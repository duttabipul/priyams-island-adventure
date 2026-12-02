import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIFT_LETTER, ISLAND_SUBTITLE, SETTING_NOTE } from './island-copy.ts';

test('the shared gift letter preserves the requested wording and line breaks', () => {
  assert.equal(GIFT_LETTER, [
    'Dear Priyam,',
    'I know how much you dream about visiting The Bahamas. So I made you a little island of your own, where you can explore, learn, and build your very first sandcastle.',
    'Until we visit The Bahamas together, let our adventure begin here.',
    'With lots of love,',
    'Baba',
  ].join('\n'));
});

test('the subtitle is exact and the fictional setting is explicit', () => {
  assert.equal(ISLAND_SUBTITLE, 'A little dream of The Bahamas, just for you. Let’s build your first sandcastle!');
  assert.match(SETTING_NOTE, /inspired by The Bahamas/);
  assert.match(SETTING_NOTE, /not an accurate map of a real island/);
});
