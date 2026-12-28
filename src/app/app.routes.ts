import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'ZoeBrew — Brewing Life. | The Modern Beverage House',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  // Menu: Overview, Dedicated Beverage Dossier, and Dedicated Category Pages
  {
    path: 'menu',
    title: 'Our Menu — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.Menu),
  },
  {
    path: 'menu/item/:id',
    title: 'Beverage Dossier — ZoeBrew Menu | Brewing Life.',
    loadComponent: () => import('./pages/menu/menu-item-detail').then((m) => m.MenuItemDetail),
  },
  {
    path: 'menu/:category',
    title: 'Menu Category — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.Menu),
  },
  // Signature Creations & 100 Measured Recipes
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
    path: 'signature-creations/recipes/:code',
    title: 'Signature Recipe — ZoeBrew | Brewing Life.',
    loadComponent: () =>
      import('./pages/signature-creations/recipe-detail').then((m) => m.RecipeDetail),
  },
  // Our Story, Academy (Overview, Masterclasses, Sensory Lab, Glossary) & Blog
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
    path: 'our-story/academy/masterclasses/:id',
    title: 'Masterclass — ZoeBrew Academy | Brewing Life.',
    loadComponent: () =>
      import('./pages/academy/masterclass-detail').then((m) => m.MasterclassDetail),
  },
  {
    path: 'our-story/academy/sensory-lab',
    title: 'Sensory Lab & Quality Control — ZoeBrew Academy | Brewing Life.',
    loadComponent: () =>
      import('./pages/academy/sensory-lab').then((m) => m.AcademySensoryLab),
  },
  {
    path: 'our-story/academy/glossary',
    title: 'Craft Glossary & Verified Sources — ZoeBrew Academy | Brewing Life.',
    loadComponent: () =>
      import('./pages/academy/glossary').then((m) => m.AcademyGlossary),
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
  // Clean Aliases & Legacy Redirects
  {
    path: 'mixology',
    redirectTo: '/our-story/academy',
    pathMatch: 'full',
  },
  {
    path: 'mixology/academy',
    redirectTo: '/our-story/academy',
    pathMatch: 'full',
  },
  {
    path: 'mixology/sensory-lab',
    redirectTo: '/our-story/academy/sensory-lab',
    pathMatch: 'full',
  },
  {
    path: 'mixology/glossary',
    redirectTo: '/our-story/academy/glossary',
    pathMatch: 'full',
  },
  {
    path: 'mixology/blog',
    redirectTo: '/our-story/blog',
    pathMatch: 'full',
  },
  {
    path: 'our-story/technology',
    redirectTo: '/technology',
    pathMatch: 'full',
  },
  {
    path: 'academy',
    redirectTo: '/our-story/academy',
    pathMatch: 'full',
  },
  {
    path: 'academy/masterclasses/:id',
    redirectTo: ({params}) => `/our-story/academy/masterclasses/${params['id'] ?? ''}`,
    pathMatch: 'full',
  },
  {
    path: 'academy/sensory-lab',
    redirectTo: '/our-story/academy/sensory-lab',
    pathMatch: 'full',
  },
  {
    path: 'academy/glossary',
    redirectTo: '/our-story/academy/glossary',
    pathMatch: 'full',
  },
  {
    path: 'recipes',
    redirectTo: '/signature-creations/recipes',
    pathMatch: 'full',
  },
  {
    path: 'recipes/:code',
    redirectTo: ({params}) => `/signature-creations/recipes/${params['code'] ?? ''}`,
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
  // Visit Us: Four Dedicated Experience Formats
  {
    path: 'visit-us',
    redirectTo: '/visit-us/cafe',
    pathMatch: 'full',
  },
  {
    path: 'visit-us/cafe',
    title: 'Visit Flagship Café — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/visit-us').then((m) => m.VisitUs),
  },
  {
    path: 'visit-us/walk-up',
    title: 'Automated Walk-Up Kiosk — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/walk-up').then((m) => m.WalkUp),
  },
  {
    path: 'visit-us/kiosk',
    title: '24/7 Automated Drive-Through — ZoeBrew | Brewing Life.',
    loadComponent: () => import('./pages/visit-us/kiosk').then((m) => m.Kiosk),
  },
  {
    path: 'visit-us/autonomous-cafe',
    title: 'The Fully Autonomous 24/7 Café — ZoeBrew | Brewing Life.',
    loadComponent: () =>
      import('./pages/visit-us/autonomous-cafe').then((m) => m.AutonomousCafe),
  },
  // Technology: Automated Café Pavilion Engineering & Commercial Blueprint
  {
    path: 'technology',
    title: 'Technology Blueprint — ZoeBrew Automated Café Pavilion | Brewing Life.',
    loadComponent: () => import('./pages/technology/technology').then((m) => m.Technology),
  },
  {
    path: 'technology/architecture',
    title: '5-Station Hardware & Food Engineering — ZoeBrew Technology | Brewing Life.',
    loadComponent: () =>
      import('./pages/technology/technology-architecture').then((m) => m.TechnologyArchitecture),
  },
  {
    path: 'technology/platform',
    title: 'Digital Platform, Vision QA & Fleet IoT — ZoeBrew Technology | Brewing Life.',
    loadComponent: () =>
      import('./pages/technology/technology-platform').then((m) => m.TechnologyPlatform),
  },
  {
    path: 'technology/safety-mep',
    title: 'Food Safety, Compliance & MEP — ZoeBrew Technology | Brewing Life.',
    loadComponent: () =>
      import('./pages/technology/technology-safety-mep').then((m) => m.TechnologySafetyMep),
  },
  {
    path: 'technology/economics',
    title: 'Unit Economics, BOM & Phased Rollout — ZoeBrew Technology | Brewing Life.',
    loadComponent: () =>
      import('./pages/technology/technology-economics').then((m) => m.TechnologyEconomics),
  },
  {
    path: 'technology/infographic',
    title: 'Interactive Pavilion Infographic — ZoeBrew Technology | Brewing Life.',
    loadComponent: () =>
      import('./pages/technology/technology-infographic').then((m) => m.TechnologyInfographic),
  },
  // Contact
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
