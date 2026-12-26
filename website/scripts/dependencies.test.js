const assert = require('node:assert/strict');
const { test } = require('node:test');

// A docs-only build skips Cheerio's selector path and Webpack's error renderer.
// Exercise both copies of css-select with the versions resolved by Yarn.
test('Cheerio selects and serializes nested markup', () => {
  const $ = require('cheerio').load('<section><h2 class="title">Docs</h2></section>');
  $('section > h2.title').text('Reference');
  assert.equal($('section').html(), '<h2 class="title">Reference</h2>');
});

test('Webpack can render build errors', () => {
  const RenderKid = require('renderkid');
  assert.match(new RenderKid().render('<div>Build failed</div>'), /Build failed/);
});
