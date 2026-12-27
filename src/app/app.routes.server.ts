import {RenderMode, ServerRoute} from '@angular/ssr';
import {CATEGORY_MASTERCLASSES} from './data/academy-data';
import {BLOG_ARTICLES} from './data/blog-data';
import {SIGNATURE_RECIPES} from './data/signature-recipes-data';
import {MENU_FILTERS, MENU_ITEMS} from './data/zoebrew-data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'menu/item/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MENU_ITEMS.map((item) => ({id: item.id}));
    },
  },
  {
    path: 'menu/:category',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MENU_FILTERS.filter((f) => f.id !== 'all').map((f) => ({category: f.id}));
    },
  },
  {
    path: 'signature-creations/recipes/:code',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return SIGNATURE_RECIPES.map((recipe) => ({code: recipe.code}));
    },
  },
  {
    path: 'our-story/academy/masterclasses/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return CATEGORY_MASTERCLASSES.map((mc) => ({id: mc.id}));
    },
  },
  {
    path: 'our-story/blog/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return BLOG_ARTICLES.map((article) => ({slug: article.slug}));
    },
  },
  // Redirect routes handled cleanly on the server
  {
    path: 'academy/masterclasses/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'recipes/:code',
    renderMode: RenderMode.Server,
  },
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: 'journal/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
