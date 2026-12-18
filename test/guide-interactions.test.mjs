// node --test test/guide-interactions.test.mjs (Node 24, as in the Pages build)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = (file) => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
const run = (script, globals) => runInNewContext(stripTypeScriptTypes(script), globals);

function media(reduced = false) {
  class Video extends EventTarget {
    paused = true;
    starts = 0;
    async play() {
      this.starts++;
      this.paused = false;
      this.dispatchEvent(new Event('play'));
    }
    pause() {
      if (this.paused) return;
      this.paused = true;
      this.dispatchEvent(new Event('pause'));
    }
  }
  const clips = [new Video(), new Video()];
  const watched = new Set();
  const motion = Object.assign(new EventTarget(), { matches: reduced });
  let notify;
  class IntersectionObserver {
    constructor(callback, options) {
      assert.equal(options.threshold, 0.5);
      notify = callback;
    }
    observe(video) { watched.add(video); }
    disconnect() { watched.clear(); }
  }
  run(read('scripts/visibleVideos.ts'), {
    window: { IntersectionObserver, matchMedia: () => motion },
    IntersectionObserver,
    document: { querySelectorAll: (selector) => {
      assert.equal(selector, 'video[data-autoplay]');
      return clips;
    } },
  });
  const visibility = (ratio) => notify([...watched].map((target) =>
    ({ target, isIntersecting: ratio > 0, intersectionRatio: ratio })));
  return { clips, motion, visibility };
}

test('both video entry points opt into the same half-visible policy', () => {
  for (const file of ['components/guide/Clip.astro', 'pages/[lang]/index.astro']) {
    assert.match(read(file), /<video\b[^>]*\bdata-autoplay\b/);
    assert.match(read(file), /import '..\/..\/scripts\/visibleVideos'/);
  }
  const { clips, visibility } = media();
  for (const [ratio, paused] of [[0.10, true], [0.60, false], [0.10, true], [0, true], [0.50, false]]) {
    visibility(ratio);
    for (const video of clips) assert.equal(video.paused, paused, 'visible fraction: ' + ratio);
  }
  assert.equal(clips[0].starts, 2);
});

test('manual pause survives scrolling independently; explicit play enables automatic play again', () => {
  const { clips: [a, b], visibility } = media();
  visibility(1);
  a.pause();
  visibility(0);
  visibility(0.7);
  assert.equal(a.paused, true);
  assert.equal(b.paused, false);
  a.play();
  visibility(0.4);
  visibility(0.6);
  assert.equal(a.paused, false);
});

test('reduced motion disables autoplay, including a change during playback', () => {
  const { clips: [a], motion, visibility } = media(true);
  visibility(1);
  assert.equal(a.starts, 0);
  motion.matches = false;
  motion.dispatchEvent(new Event('change'));
  visibility(1);
  assert.equal(a.paused, false);
  motion.matches = true;
  motion.dispatchEvent(new Event('change'));
  visibility(1);
  assert.equal(a.paused, true);
  assert.equal(a.starts, 1);
});

test('chart hover and keyboard preview change the highlight, not the announced pin', () => {
  function series(tagName, series) {
    const item = new EventTarget();
    return Object.assign(item, {
      tagName, dataset: { series },
      setAttribute: (key, value) => { item[key] = value; },
      classList: { toggle: (key, value) => { item[key] = value; } },
    });
  }
  const a = series('BUTTON', '0');
  const b = series('BUTTON', '1');
  const line = series('g', '1');
  const root = { classList: { toggle() {} }, querySelectorAll: () => [a, b, line] };
  const script = read('components/guide/GoalDiffChart.astro').split('<script>')[1].split('</script>')[0];
  run(script, { document: { querySelectorAll: () => [root] } });
  const pressed = () => [a['aria-pressed'], b['aria-pressed']];
  a.dispatchEvent(new Event('click'));
  for (const [target, start, end] of [[b, 'focus', 'blur'], [line, 'mouseenter', 'mouseleave']]) {
    target.dispatchEvent(new Event(start));
    assert.deepEqual(pressed(), ['true', 'false']);
    assert.equal(b.on, true);
    target.dispatchEvent(new Event(end));
    assert.equal(a.on, true);
    assert.deepEqual(pressed(), ['true', 'false']);
  }
  line.dispatchEvent(new Event('click'));
  assert.deepEqual(pressed(), ['false', 'true']);
  b.dispatchEvent(new Event('click'));
  assert.deepEqual(pressed(), ['false', 'false']);
});

test('language choices scroll inside the remaining viewport, including a wrapped header', () => {
  const menu = read('components/LanguageSwitcher.astro');
  const bar = read('layouts/Base.astro');
  // Percentage heights must resolve against the entire bar, not just its summary.
  assert.match(bar, /\.bar\s*\{[^}]*position:\s*relative/);
  assert.doesNotMatch(menu, /\.lang\s*\{[^}]*position:\s*relative/);
  const css = menu.match(/\bul\s*\{([^}]*)\}/)[1];
  assert.match(css, /overflow-y:\s*auto/);
  assert.match(css, /max-height:\s*calc\(100vh - 100% - \d+px\)/);
  const gap = +css.match(/top:\s*calc\(100% \+ (\d+)px\)/)[1];
  const reserve = +css.match(/max-height:\s*calc\(100dvh - 100% - (\d+)px - env\(safe-area-inset-bottom, 0px\)\)/)[1];
  for (const [height, header, inset] of [[412, 60, 16], [320, 112, 0], [844, 62, 16]]) {
    const room = height - header - reserve - inset;
    assert.ok(room > 44 && header + gap + room <= height - inset);
  }
});


test('the reused screenshot dialog is named before each modal open', () => {
  const component = read('components/guide/Screenshot.astro');
  const script = component.match(/<script>([\s\S]*?)<\/script>/)[1];
  const attrs = new Map(), image = {}, caption = {}, namesAtOpen = [];
  const closeNames = [];
  const close = { setAttribute(key, value) { assert.equal(key, 'aria-label'); closeNames.push(value); } };
  let click, shown, dialog;
  const html = {
    querySelector: () => dialog,
    createElement: () => ({
      setAttribute: (key, value) => attrs.set(key, value),
      addEventListener() {},
      querySelector: (selector) => selector === 'img' ? image : selector === '.lightbox-close' ? close : caption,
      showModal() { namesAtOpen.push(attrs.get('aria-label')); shown = true; },
    }),
    addEventListener: (type, fn) => { if (type === 'click') click = fn; },
    documentElement: { classList: { add() {}, remove() {} } },
    body: { append: (value) => { dialog = value; } },
  };
  run(script, { document: html });
  function screen(alt, title, closeLabel) {
    click({ preventDefault() {}, target: { closest() {
      return {
        href: '/ordinary-screenshot.webp', dataset: { closeLabel },
        getAttribute: () => alt,
        closest: () => ({ querySelector: () => ({ textContent: title }) }),
      };
    } } });
  }
  screen('Kalendář zápasů', 'Rozpis', 'Zavřít');
  screen('Tabulka ligy', 'Pořadí', 'Zavřít');
  screen('', ' Výsledky ', 'Zavrieť');
  assert.deepEqual(closeNames, ['Zavřít', 'Zavřít', 'Zavrieť']);
  assert.equal(shown, true);
  assert.deepEqual(namesAtOpen, ['Kalendář zápasů', 'Tabulka ligy', 'Výsledky']);
});

// Guard short, distinguishing parts of the public rules, not whole paragraphs.
// Every other guide language uses the English articles.
const guideTerms = {
  cs: {
    eliteWindow: /Skupina Elite se losuje jen tehdy.+každé kolo.+společný čas.+všech jejích klubů/i,
    saved: /uložené sestavy včetně zraněných/i, separate: /náhrady.+zvlášť/i,
    energy: /(?:víc|větším) než 15 bodů/i, close: /konci bloku 1.+před přestávkou/i,
    tie: /výhry v základní době.+vzájemných zápasů.+venku.+nasazení.+Rapid.+los/i, standings: 'body-a-tabulka',
    funds: /75 %.+dost Flow/i, waiting: /vhodné místo.+dalším připojení/i,
    activity: /GP.+den podpisu.+Flow.+následující herní den/i,
    reward: /deset juniorů.+Základní.+Pokročilý/i, widen: /nezaručí.+stálí boti mimo/i,
    rookie: /nováčkovských ligách.+farm.+před začátkem sezóny/i,
    gsaa: /v play-off ani v Elite.+nevyžaduje minimální počet zápasů/i,
  },
  en: {
    eliteWindow: /An Elite group is drawn only when every round has a common time within all its clubs' local windows/i,
    saved: /saved lineup, including injured/i, separate: /replacements.+separately/i,
    energy: /more than 15 energy points/i, close: /end of block 1.+before the break/i,
    tie: /regulation wins.+head-to-head.+away goals.+original seeding.+Rapid.+lots/i, standings: 'points-and-the-table',
    funds: /75 %.+Flow available/i, waiting: /suitable place.+next time you connect/i,
    activity: /GP.+signing day.+Flow.+next game day/i,
    reward: /ten juniors.+Basic.+Advanced/i, widen: /not guaranteed.+permanent bots outside/i,
    rookie: /rookie leagues.+farm.+before the season/i,
    gsaa: /playoffs and Elite.+no minimum number of games/i,
  },
  sk: {
    eliteWindow: /Skupina Elite sa žrebuje len vtedy.+každé kolo.+spoločný čas.+všetkých jej klubov/i,
    saved: /uloženej zostavy vrátane zranených/i, separate: /náhrady.+zvlášť/i,
    energy: /(?:viac|väčšom) ako 15 bodov/i, close: /konci bloku 1.+pred prestávkou/i,
    tie: /výhry v základnom čase.+vzájomných zápasov.+vonku.+nasadenie.+Rapid.+žreb/i, standings: 'body-a-tabuľka',
    funds: /75 %.+dosť Flow/i, waiting: /vhodné miesto.+ďalšom pripojení/i,
    activity: /GP.+deň podpisu.+Flow.+nasledujúci herný deň/i,
    reward: /desať juniorov.+Základný.+Pokročilý/i, widen: /nezaručí.+stáli boti mimo/i,
    rookie: /nováčikovských ligách.+farm.+pred začiatkom sezóny/i,
    gsaa: /v play-off ani v Elite.+nevyžaduje minimálny počet zápasov/i,
  },
};

for (const [locale, word] of Object.entries(guideTerms)) {
  const guide = slug => read('content/guide/' + locale + '/' + slug + '.mdx');
  const flat = value => value.replace(/\s+/g, ' ');
  const rule = (slug, icon) => {
    const source = guide(slug);
    const start = source.indexOf('<Rule icon="' + icon + '"');
    assert.notEqual(start, -1, slug + ': ' + icon);
    const end = source.indexOf('</Rule>', start);
    assert.ok(end > start);
    return flat(source.slice(start, end));
  };
  test(locale + ': scouting uses saved ratings; both special units have an opening margin', () => {
    const scouting = rule('match', 'search');
    assert.match(scouting, word.saved);
    assert.match(scouting, word.separate);
    for (const [icon, unit] of [['bolt', 'PP'], ['shield', 'PK']]) {
      const body = rule('match', icon).split('>')[1];
      assert.ok(body.includes(unit + '1') && body.includes(unit + '2'));
      assert.match(body, word.energy);
    }
  });
  test(locale + ': calendar boundaries, league tiebreak and fallback draw', () => {
    assert.match(guide('market'), word.close);
    const tie = rule('rules', 'balance');
    assert.match(tie, word.tie);
    assert.ok(tie.includes('../season/#' + word.standings));
    assert.match(rule('season', 'format_list_numbered'), /CHL/);
    const headings = [...guide('season').matchAll(/^## (.+)$/gm)];
    assert.ok(headings.some(([, h]) => h.trim().toLowerCase().replaceAll(' ', '-') === word.standings));
    assert.match(rule('season', 'tune'), word.widen);
  });
  test(locale + ': the seasonal guide documents the local start window and Elite overlap', () => {
    const season = guide('season');
    const timeZoneRules = flat(season.slice(season.indexOf('| **'), season.indexOf('\n## ', season.indexOf('| **'))));
    assert.match(timeZoneRules, /07:00.+21:59/);
    assert.doesNotMatch(timeZoneRules, /(?<!\d)0?7:00\s*[–-]\s*21:00/);
    assert.match(timeZoneRules, word.eliteWindow);
  });
  test(locale + ': rookie leagues waive the six-game rule; playoff GSAA has no games threshold', () => {
    assert.match(rule('season', 'workspace_premium'), word.rookie);
    const board = flat(guide('challenges').split('## ').find(section => section.includes('Golden Glove')));
    assert.match(board, word.gsaa);
    assert.ok(board.includes('15/44') && board.includes('25'));
  });
  test(locale + ': partial maintenance, return, signing day and junior grade', () => {
    assert.match(rule('club', 'build'), word.funds);
    assert.match(rule('club', 'login'), word.waiting);
    assert.match(guide('club'), word.activity);
    assert.match(flat(guide('juniors').split(/\r?\n## /).at(-1)), word.reward);
  });
}

test('story grid keeps its preferred minimum only when it fits inside the gutters', () => {
  const style = read('pages/[lang]/story.astro').match(/\.areas\s*\{([^}]+)\}/);
  assert.match(style[1], /minmax\(min\(100%,\s*320px\),\s*1fr\)/);
});

test('guide cards fit short rows and allow a long translated word to wrap', () => {
  const page = read('pages/[lang]/guide/index.astro');
  assert.match(page, /\.cards\s*\{[^}]*minmax\(min\(100%,\s*280px\),\s*1fr\)/);
  assert.match(page, /\.text\s*\{[^}]*overflow-wrap:\s*anywhere/);
});

test('both guide controls use the page language, even when the article falls back to English', () => {
  const locales = run(read('i18n/locales.ts').match(/locales = (\[.*?\])/)[1], {});
  const ui = read('i18n/ui.ts').split('export function useTranslations')[0]
    .replace(/^import .*|^export \{.*$/gm, '').replaceAll('export ', '');
  const labels = run(ui + '\nui', { locales });
  assert.match(read('layouts/GuideLayout.astro'), /aria-label=\{t\('guide.breadcrumb'\)\}/);
  assert.match(read('components/guide/Screenshot.astro'), /data-close-label=\{t\('guide.closeImage'\)\}/);
  for (const locale of locales) {
    for (const key of ['guide.breadcrumb', 'guide.closeImage']) {
      assert.ok(labels[locale][key].trim(), locale + ': ' + key);
      if (locale !== 'en') assert.notEqual(labels[locale][key], labels.en[key]);
    }
  }
});

test('both charts and every win column by attribute gap agree with the final-score histogram', () => {
  const { points } = JSON.parse(read('data/goal-diff.json'));
  for (const chart of ['StrengthChart', 'GoalDiffChart']) {
    assert.ok(read('components/guide/' + chart + '.astro').includes("from '../../data/goal-diff.json'"));
  }
  const chart = read('components/guide/StrengthChart.astro');
  const formula = chart.match(/const data = ([\s\S]*?);\s*\n\s*const labels =/)[1];
  const bars = run(formula, { histogram: { points } });
  assert.deepEqual(points.map(p => p.gap), [0, 5, 10, 15, 20, 50]);
  assert.equal(bars.length, points.length);
  for (const [i, { gap, counts }] of points.entries()) {
    assert.equal(counts.length, 21);
    assert.ok(counts.every(n => Number.isInteger(n) && n >= 0));
    assert.equal(counts[10], 0);
    const games = counts.reduce((sum, n) => sum + n, 0);
    assert.equal(games, gap === 0 ? 80000 : 40000);
    const wins = counts.reduce((sum, n, bin) => bin > 10 ? sum + n : sum, 0);
    assert.equal(bars[i].gap, gap);
    assert.equal(bars[i].win, 100 * wins / games);
    // The historical summary has 50.1%; the guide explicitly distinguishes that claim.
    if (gap === 0) assert.equal(wins, 39779);
  }
  for (const locale of Object.keys(guideTerms)) {
    const source = read('content/guide/' + locale + '/calibration.mdx');
    const table = source.split('<StrengthChart />')[1].split('</div>')[0];
    assert.match(table, /39[ ,]779[\s\S]*49[.,]7[\s\S]*50[.,]1/);
    const rows = [...table.matchAll(/^\| (0|\+\d+)[^|]*\| (\d+[.,]\d) % \|/gm)];
    assert.equal(rows.length, bars.length, locale);
    rows.forEach(([, gap, pct], i) => {
      assert.equal(Number(gap), bars[i].gap);
      assert.equal(pct.replace(',', '.'), bars[i].win.toFixed(1), locale + ': ' + gap);
    });
  }
});
