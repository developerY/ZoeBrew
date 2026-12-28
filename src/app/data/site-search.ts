import {CATEGORY_MASTERCLASSES} from './academy-data';
import {BLOG_ARTICLES} from './blog-data';
import {
  CREATIONS_PRIMARY_LINKS,
  MENU_CATEGORY_NAV_ITEMS,
  MIXOLOGY_PRIMARY_LINKS,
  STORY_PRIMARY_LINKS,
  TECHNOLOGY_PRIMARY_LINKS,
  VISIT_PRIMARY_LINKS,
} from './navigation-data';
import {SIGNATURE_RECIPES} from './signature-recipes-data';
import {MENU_ITEMS} from './zoebrew-data';

export type SearchGroupId = 'all' | 'page' | 'menu' | 'recipe' | 'academy' | 'blog';

export interface SearchGroupMeta {
  readonly id: SearchGroupId;
  readonly label: string;
  readonly icon: string;
}

export interface SearchEntry {
  readonly id: string;
  readonly group: Exclude<SearchGroupId, 'all'>;
  readonly groupLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly meta?: string;
  readonly path: string;
  readonly queryParams?: Readonly<Record<string, string>>;
  readonly icon: string;
  readonly keywords: string;
}

export interface SearchResultGroup {
  readonly group: Exclude<SearchGroupId, 'all'>;
  readonly label: string;
  readonly items: readonly SearchEntry[];
}

export const SEARCH_GROUPS: readonly SearchGroupMeta[] = [
  {id: 'all', label: 'All', icon: 'search'},
  {id: 'page', label: 'Pages', icon: 'web'},
  {id: 'menu', label: 'Menu', icon: 'local_cafe'},
  {id: 'recipe', label: '100 Recipes', icon: 'menu_book'},
  {id: 'academy', label: 'Academy', icon: 'school'},
  {id: 'blog', label: 'Blog', icon: 'article'},
];

const GROUP_LABELS: Readonly<Record<Exclude<SearchGroupId, 'all'>, string>> = {
  page: 'Pages & Sections',
  menu: 'Menu Offerings',
  recipe: '100 Signature Recipes',
  academy: 'ZoeBrew Academy Masterclasses',
  blog: 'ZoeBrew Blog Stories',
};

const GROUP_ORDER: readonly Exclude<SearchGroupId, 'all'>[] = [
  'page',
  'menu',
  'recipe',
  'academy',
  'blog',
];

let cachedIndex: readonly SearchEntry[] | null = null;

export function buildSiteSearchIndex(): readonly SearchEntry[] {
  if (cachedIndex) {
    return cachedIndex;
  }

  const entries: SearchEntry[] = [];

  // 1. Core pages & section hubs
  entries.push({
    id: 'page:home',
    group: 'page',
    groupLabel: GROUP_LABELS.page,
    title: 'Home — ZoeBrew Brewing Life',
    subtitle: 'Modern non-alcoholic beverage house overview, featured pours & experiences',
    meta: 'Home',
    path: '/',
    icon: 'home',
    keywords: 'home landing zoebrew brewing life modern beverage house',
  });

  for (const item of MENU_CATEGORY_NAV_ITEMS) {
    entries.push({
      id: `page:menu-${item.id}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: item.id === 'all' ? 'Complete Menu' : `Menu · ${item.label}`,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords: `menu category ${item.id} ${item.label} ${item.description}`.toLowerCase(),
    });
  }

  for (const item of CREATIONS_PRIMARY_LINKS) {
    entries.push({
      id: `page:creations-${item.path}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: item.label,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords: `creations signature ${item.label} ${item.description}`.toLowerCase(),
    });
  }

  for (const item of MIXOLOGY_PRIMARY_LINKS) {
    entries.push({
      id: `page:mixology-${item.path}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: item.label,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords: `mixology academy blog sensory lab glossary craft ${item.label} ${item.description}`.toLowerCase(),
    });
  }

  for (const item of STORY_PRIMARY_LINKS) {
    if (item.path.startsWith('/technology')) {
      continue;
    }
    entries.push({
      id: `page:story-${item.path}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: item.label,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords: `our story heritage philosophy mission vision ${item.label} ${item.description}`.toLowerCase(),
    });
  }

  for (const item of VISIT_PRIMARY_LINKS) {
    if (item.path === '/contact') {
      continue;
    }
    entries.push({
      id: `page:visit-${item.path}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: `Visit Us · ${item.label}`,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords: `visit locations cafe kiosk drive through autonomous ${item.label} ${item.description}`.toLowerCase(),
    });
  }

  const techKeywordMap: Readonly<Record<string, string>> = {
    '/technology':
      'technology pavilion blueprint automated cafe 5.61 m2 120 150 drinks hr 13 platforms competitor benchmark cafe x artly briggo botrista blendid',
    '/technology/architecture':
      'hardware 5 stations linear magnetic puck spine 8 movers franke sb1200 eversys cameo enigma matcha vortex boba retrogradation smoothie 64 dba mocktail kombucha 35f follett 580 lb ice cup dropper',
    '/technology/platform':
      'platform software orchestration iot thermal synchronization 5 drink scheduler queueing jetson orin nx 16gb 157 tops vision qa 12 cubby smart lockers aws greengrass emqx mqtt dual 5g ups noc pci 7.0 faster act allergen',
    '/technology/safety-mep':
      'food safety sanitation cip sip 2am uv-c 275nm ozone compliance ul 751 nsf 25 fda 4-204.111 ca hsc 114145 r-290 asse 1022 nfpa 55 co2 ada mep 208v 50a 11.20 kw 133.7 kwh 20600 btu sca water solids trap 400 cup autonomy fieldops sop',
    '/technology/economics':
      'unit economics calculator route density 1:3 1:6 1:9 ebitda payback irr capex bom 13 subsystems 135747 109397 core-3 flagship pilot hospital airport mag acdbe section 179 lease rollout roadmap',
    '/technology/infographic':
      'infographic interactive visual canvas charts plotly 3d webgl ebitda landscape surface walk-up parallel simulator gantt acoustic dba ice bottleneck 4-zone elevation roadmap',
  };

  for (const item of TECHNOLOGY_PRIMARY_LINKS) {
    entries.push({
      id: `page:tech-${item.path}`,
      group: 'page',
      groupLabel: GROUP_LABELS.page,
      title: `Technology · ${item.label}`,
      subtitle: item.description,
      meta: item.meta,
      path: item.path,
      icon: item.icon,
      keywords:
        `technology engineering blueprint ${item.label} ${item.description} ${techKeywordMap[item.path] ?? ''}`.toLowerCase(),
    });
  }

  entries.push({
    id: 'page:contact',
    group: 'page',
    groupLabel: GROUP_LABELS.page,
    title: 'Contact & Partnerships',
    subtitle: 'Inquiries, flagship updates, press, and automated kiosk partnerships',
    meta: 'Connect',
    path: '/contact',
    icon: 'mail',
    keywords: 'contact email partnerships press franchise support inquiries',
  });

  // 2. All Menu Offerings -> /menu/item/:id
  for (const item of MENU_ITEMS) {
    entries.push({
      id: `menu:${item.id}`,
      group: 'menu',
      groupLabel: GROUP_LABELS.menu,
      title: item.name,
      subtitle: `${item.categoryLabel} · ${item.description}`,
      meta: `$${item.price.toFixed(2)}`,
      path: `/menu/item/${item.id}`,
      icon: 'local_cafe',
      keywords: [
        item.name,
        item.categoryLabel,
        item.category,
        item.description,
        item.dietary,
        item.serving,
        item.caffeine ?? '',
        ...(item.notes ?? []),
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 3. All 100 Signature Recipes -> /signature-creations/recipes/:code
  for (const recipe of SIGNATURE_RECIPES) {
    entries.push({
      id: `recipe:${recipe.code}`,
      group: 'recipe',
      groupLabel: GROUP_LABELS.recipe,
      title: `${recipe.code} · ${recipe.name}`,
      subtitle: `${recipe.categoryLabel} · ${recipe.yield} · ${recipe.nutrition.calories} kcal`,
      meta: recipe.code,
      path: `/signature-creations/recipes/${recipe.code}`,
      icon: 'menu_book',
      keywords: [
        recipe.code,
        recipe.name,
        recipe.categoryLabel,
        recipe.categoryId,
        recipe.ingredientsRaw,
        recipe.inspiration,
        recipe.pairWith,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 4. All 10 Academy Masterclasses -> /our-story/academy/masterclasses/:id
  for (const mc of CATEGORY_MASTERCLASSES) {
    entries.push({
      id: `academy:${mc.id}`,
      group: 'academy',
      groupLabel: GROUP_LABELS.academy,
      title: `Masterclass ${mc.numberLabel} · ${mc.title}`,
      subtitle: mc.subtitle,
      meta: `Module ${mc.numberLabel}`,
      path: `/our-story/academy/masterclasses/${mc.id}`,
      icon: mc.icon,
      keywords: [
        mc.numberLabel,
        mc.title,
        mc.shortTitle,
        mc.subtitle,
        mc.standard,
        ...mc.keyHighlights,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 5. All 20 Blog Articles -> /our-story/blog/:slug
  for (const article of BLOG_ARTICLES) {
    entries.push({
      id: `blog:${article.slug}`,
      group: 'blog',
      groupLabel: GROUP_LABELS.blog,
      title: article.title,
      subtitle: `${article.categoryLabel} · ${article.metaDescription}`,
      meta: article.readingTime,
      path: `/our-story/blog/${article.slug}`,
      icon: 'article',
      keywords: [
        article.title,
        article.slug,
        article.categoryLabel,
        article.metaDescription,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  cachedIndex = entries;
  return cachedIndex;
}

const DEFAULT_QUICK_JUMP_PATHS = new Set<string>([
  '/menu/coffee',
  '/menu/matcha',
  '/menu/mocktails',
  '/signature-creations/recipes',
  '/our-story/academy',
  '/our-story/academy/sensory-lab',
  '/our-story/blog',
  '/technology',
  '/technology/infographic',
  '/technology/economics',
  '/visit-us/autonomous-cafe',
]);

function scoreEntry(entry: SearchEntry, rawQuery: string, tokens: readonly string[]): number {
  const titleLower = entry.title.toLowerCase();
  const metaLower = (entry.meta ?? '').toLowerCase();
  const subtitleLower = entry.subtitle.toLowerCase();

  if (metaLower === rawQuery || titleLower === rawQuery) {
    return 120;
  }
  if (titleLower.startsWith(rawQuery) || metaLower.startsWith(rawQuery)) {
    return 95;
  }

  let score = 0;
  let allTokensMatch = true;

  for (const token of tokens) {
    if (titleLower.includes(token)) {
      score += 35;
    } else if (metaLower.includes(token)) {
      score += 30;
    } else if (subtitleLower.includes(token)) {
      score += 18;
    } else if (entry.keywords.includes(token)) {
      score += 10;
    } else {
      allTokensMatch = false;
      break;
    }
  }

  if (!allTokensMatch) {
    return 0;
  }

  if (titleLower.includes(rawQuery)) {
    score += 25;
  }
  // Slight boost to direct page hubs on short navigation queries
  if (entry.group === 'page' && score > 0) {
    score += 8;
  }
  return score;
}

export function searchSite(
  query: string,
  groupFilter: SearchGroupId = 'all',
  maxResults = 24,
): readonly SearchEntry[] {
  const index = buildSiteSearchIndex();
  const pool =
    groupFilter === 'all' ? index : index.filter((entry) => entry.group === groupFilter);

  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    if (groupFilter === 'all') {
      return pool.filter((entry) => DEFAULT_QUICK_JUMP_PATHS.has(entry.path)).slice(0, maxResults);
    }
    return pool.slice(0, Math.min(maxResults, 10));
  }

  const tokens = normalized.split(/\s+/).filter((t) => t.length > 0);
  if (tokens.length === 0) {
    return [];
  }

  const scored: {entry: SearchEntry; score: number}[] = [];
  for (const entry of pool) {
    const score = scoreEntry(entry, normalized, tokens);
    if (score > 0) {
      scored.push({entry, score});
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.entry.title.localeCompare(b.entry.title);
  });

  return scored.slice(0, maxResults).map((s) => s.entry);
}

export function groupSearchResults(entries: readonly SearchEntry[]): readonly SearchResultGroup[] {
  const buckets = new Map<Exclude<SearchGroupId, 'all'>, SearchEntry[]>();
  for (const entry of entries) {
    const list = buckets.get(entry.group);
    if (list) {
      list.push(entry);
    } else {
      buckets.set(entry.group, [entry]);
    }
  }

  const grouped: SearchResultGroup[] = [];
  for (const group of GROUP_ORDER) {
    const items = buckets.get(group);
    if (items && items.length > 0) {
      grouped.push({
        group,
        label: GROUP_LABELS[group],
        items,
      });
    }
  }
  return grouped;
}
