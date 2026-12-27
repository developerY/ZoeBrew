import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSiteSearchIndex, groupSearchResults, searchSite} from './site-search';
import {MENU_ITEMS} from './zoebrew-data';
import {SIGNATURE_RECIPES} from './signature-recipes-data';
import {CATEGORY_MASTERCLASSES} from './academy-data';
import {BLOG_ARTICLES} from './blog-data';

test('site search index includes every menu item, 100 recipes, 10 masterclasses, 20 blog posts, and pages', () => {
  const index = buildSiteSearchIndex();

  const menuCount = index.filter((e) => e.group === 'menu').length;
  const recipeCount = index.filter((e) => e.group === 'recipe').length;
  const academyCount = index.filter((e) => e.group === 'academy').length;
  const blogCount = index.filter((e) => e.group === 'blog').length;
  const pageCount = index.filter((e) => e.group === 'page').length;

  assert.equal(menuCount, MENU_ITEMS.length);
  assert.equal(recipeCount, SIGNATURE_RECIPES.length);
  assert.equal(academyCount, CATEGORY_MASTERCLASSES.length);
  assert.equal(blogCount, BLOG_ARTICLES.length);
  assert.ok(pageCount >= 20, `Expected at least 20 page entries, got ${pageCount}`);

  for (const entry of index) {
    assert.ok(entry.path.startsWith('/'), `Invalid route path: ${entry.path}`);
    assert.ok(!entry.path.includes('undefined'), `Route contains undefined: ${entry.path}`);
  }
});

test('exact recipe code lookup ranks that recipe first', () => {
  const results = searchSite('04.01');
  assert.ok(results.length > 0);
  assert.equal(results[0].path, '/signature-creations/recipes/04.01');
});

test('cross-site search for matcha returns menu, recipe, academy, and blog entries', () => {
  const results = searchSite('matcha', 'all', 40);
  const groups = new Set(results.map((r) => r.group));
  assert.ok(groups.has('page'));
  assert.ok(groups.has('menu'));
  assert.ok(groups.has('recipe'));
  assert.ok(groups.has('academy'));
  assert.ok(groups.has('blog'));
});

test('group filter restricts results strictly to the chosen entity type', () => {
  const blogOnly = searchSite('coffee', 'blog', 20);
  assert.ok(blogOnly.length > 0);
  assert.ok(blogOnly.every((r) => r.group === 'blog'));

  const menuOnly = searchSite('matcha', 'menu', 20);
  assert.ok(menuOnly.length > 0);
  assert.ok(menuOnly.every((r) => r.group === 'menu'));
  assert.ok(menuOnly.every((r) => r.path.startsWith('/menu/item/')));
});

test('empty query returns curated quick jumps and nonsense query returns empty list', () => {
  const quickJumps = searchSite('');
  assert.ok(quickJumps.length >= 6);

  const grouped = groupSearchResults(quickJumps);
  assert.ok(grouped.length >= 1);

  const noMatch = searchSite('zzzznonexistentbeverage999');
  assert.deepEqual(noMatch, []);
});
