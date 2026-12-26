import {RenderMode, ServerRoute} from '@angular/ssr';
import {BLOG_ARTICLES} from './data/blog-data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'our-story/blog/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return BLOG_ARTICLES.map((article) => ({slug: article.slug}));
    },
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
