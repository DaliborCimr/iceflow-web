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
