import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'ZoeBrew — Brewing Life. | The Modern Beverage House',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'menu',
    title: 'Our Menu — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.Menu),
  },
  {
    path: 'signature-creations',
    title: 'Signature Creations — ZoeBrew | Brewing Life.',
    loadComponent: () =>
      import('./pages/signature-creations/signature-creations').then((m) => m.SignatureCreations),
  },
  {
    path: 'signature-creations/recipes',
    title: '100 Signature Recipes — ZoeBrew | Brewing Life.',
    loadComponent: () =>
      import('./pages/signature-creations/recipes').then((m) => m.SignatureRecipes),
  },
  {
    path: 'our-story',
    title: 'Our Story — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/our-story/our-story').then((m) => m.OurStory),
  },
  {
    path: 'our-story/academy',
    title: 'ZoeBrew Academy — Learn the Art of Beverage Craft | Brewing Life.',
    loadComponent: () => import('./pages/academy/academy').then((m) => m.Academy),
  },
  {
    path: 'our-story/blog',
    title: 'ZoeBrew Blog — Craft Essays & Botanical Heritage | Brewing Life.',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'our-story/blog/:slug',
    title: 'ZoeBrew Blog — Our Story | Brewing Life.',
    loadComponent: () => import('./pages/blog/blog-article').then((m) => m.BlogArticlePage),
  },
  {
    path: 'academy',
    redirectTo: 'our-story/academy',
    pathMatch: 'full',
  },
  {
    path: 'blog',
    redirectTo: '/our-story/blog',
    pathMatch: 'full',
  },
  {
    path: 'blog/:slug',
    redirectTo: ({params}) => `/our-story/blog/${params['slug'] ?? ''}`,
    pathMatch: 'full',
  },
  {
    path: 'journal',
    redirectTo: '/our-story/blog',
    pathMatch: 'full',
  },
  {
    path: 'journal/:slug',
    redirectTo: ({params}) => `/our-story/blog/${params['slug'] ?? ''}`,
    pathMatch: 'full',
  },
  {
    path: 'visit-us',
    redirectTo: 'visit-us/cafe',
    pathMatch: 'full',
  },
  {
    path: 'visit-us/cafe',
    title: 'Visit Café — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/visit-us').then((m) => m.VisitUs),
  },
  {
    path: 'visit-us/walk-up',
    title: 'Automated Walk-Up Kiosk — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/walk-up').then((m) => m.WalkUp),
  },
  {
    path: 'visit-us/kiosk',
    title: '24/7 Automated Kiosk — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/kiosk').then((m) => m.Kiosk),
  },
  {
    path: 'visit-us/autonomous-cafe',
    title: 'The Fully Autonomous 24/7 Café — ZoeBrew | Brewing Life.',
    loadComponent: () =>
      import('./pages/visit-us/autonomous-cafe').then((m) => m.AutonomousCafe),
  },
  {
    path: 'contact',
    title: 'Contact — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
