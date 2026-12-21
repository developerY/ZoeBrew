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
    path: 'our-story',
    title: 'Our Story — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/our-story/our-story').then((m) => m.OurStory),
  },
  {
    path: 'visit-us',
    title: 'Visit Us — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/visit-us').then((m) => m.VisitUs),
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
