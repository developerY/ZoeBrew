import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  filterBlogArticles,
  getAdjacentBlogArticle,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from './blog-data';

function resolveAsset(urlPath: string): string {
  const cwd = process.cwd();
  if (urlPath.startsWith('/assets/')) {
    return path.join(cwd, 'public', urlPath.slice(1));
  }
  return path.join(cwd, urlPath.replace(/^\/+/, ''));
}

test('BLOG_ARTICLES contains all 21 editorial stories with unique slugs and unique on-disk images', () => {
  assert.equal(BLOG_ARTICLES.length, 21);
  assert.equal(BLOG_CATEGORIES.length, 6);

  const slugs = new Set<string>();
  const images = new Set<string>();

  for (let i = 0; i < BLOG_ARTICLES.length; i++) {
    const article = BLOG_ARTICLES[i];
    assert.equal(article.number, i + 1);
    assert.ok(article.title.length > 10);
    assert.ok(article.metaDescription.length > 30);
    assert.ok(article.introParagraphs.length >= 2);
    assert.ok(article.sections.length >= 2);
    assert.ok(!slugs.has(article.slug), `Duplicate slug: ${article.slug}`);
    assert.ok(!images.has(article.imageUrl), `Reused blog photo: ${article.imageUrl}`);
    slugs.add(article.slug);
    images.add(article.imageUrl);

    const diskPath = resolveAsset(article.imageUrl);
    assert.ok(fs.existsSync(diskPath), `Missing blog image on disk: ${article.imageUrl}`);
  }

  assert.equal(slugs.size, 21);
  assert.equal(images.size, 21);
});

test('filterBlogArticles filters accurately by category and search query across all 21 stories', () => {
  const academy = filterBlogArticles(BLOG_ARTICLES, 'zoebrew-academy', '');
  assert.equal(academy.length, 12);

  const heritage = filterBlogArticles(BLOG_ARTICLES, 'botanical-heritage', '');
  assert.equal(heritage.length, 4);

  const matcha = filterBlogArticles(BLOG_ARTICLES, 'all', '78°C');
  assert.ok(matcha.some((a) => a.slug === 'art-of-ceremonial-matcha-78c'));

  const espresso = filterBlogArticles(BLOG_ARTICLES, 'zoebrew-academy', 'shakerato');
  assert.ok(espresso.some((a) => a.slug === 'how-to-make-better-espresso-drinks'));

  const pairing = filterBlogArticles(BLOG_ARTICLES, 'pairing-hospitality', 'olive-oil');
  assert.equal(pairing.length, 1);
  assert.equal(pairing[0].slug, 'how-to-pair-drinks-with-pastries');

  const none = filterBlogArticles(BLOG_ARTICLES, 'all', 'xyznonexistentterm');
  assert.equal(none.length, 0);
});

test('slug lookup, rich fields, adjacent navigation, and related stories handle boundaries cleanly', () => {
  assert.equal(getBlogArticleBySlug('welcome-to-zoebrew')?.number, 1);
  assert.equal(getBlogArticleBySlug('how-to-make-better-espresso-drinks')?.number, 11);
  assert.equal(getBlogArticleBySlug('how-to-pair-drinks-with-pastries')?.number, 20);
  assert.equal(getBlogArticleBySlug('complete-guide-zero-proof-mixology')?.number, 21);
  assert.equal(getBlogArticleBySlug('missing-slug'), undefined);

  const flagship = getBlogArticleBySlug('complete-guide-zero-proof-mixology');
  assert.equal(flagship?.isFlagshipGuide, true);
  assert.equal(flagship?.sections.length, 10);
  assert.equal(flagship?.sections.filter((s) => s.table).length, 4);
  assert.ok(
    filterBlogArticles(BLOG_ARTICLES, 'zoebrew-academy', 'aquafaba').some(
      (a) => a.slug === 'complete-guide-zero-proof-mixology',
    ),
  );

  const pairingPost = getBlogArticleBySlug('how-to-pair-drinks-with-pastries');
  const tableSection = pairingPost?.sections.find((s) => s.table);
  assert.equal(tableSection?.table?.rows.length, 10);
  assert.ok(pairingPost?.zoebrewThought);

  const mocktailPost = getBlogArticleBySlug('mocktail-mixology-techniques');
  const techSection = mocktailPost?.sections.find((s) => s.subSections);
  assert.equal(techSection?.subSections?.length, 10);
  assert.ok((mocktailPost?.sources?.length ?? 0) >= 2);

  assert.equal(getAdjacentBlogArticle(BLOG_ARTICLES, 'welcome-to-zoebrew', 'prev'), null);
  assert.equal(
    getAdjacentBlogArticle(BLOG_ARTICLES, 'beverage-and-pastry-pairing-guide', 'next')?.slug,
    'how-to-make-better-espresso-drinks',
  );
  assert.equal(
    getAdjacentBlogArticle(BLOG_ARTICLES, 'complete-guide-zero-proof-mixology', 'next'),
    null,
  );

  const related = getRelatedBlogArticles(BLOG_ARTICLES, 'art-of-ceremonial-matcha-78c', 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((a) => a.slug !== 'art-of-ceremonial-matcha-78c'));
  assert.ok(related.every((a) => a.categoryId === 'zoebrew-academy'));
});
