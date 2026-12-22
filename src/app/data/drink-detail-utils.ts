import {MenuItem} from './zoebrew-data';
import {DRINK_DETAILS_BY_ID, DrinkDetail} from './zoebrew-drink-details';

export type DetailSectionKey = 'ingredients' | 'recipe' | 'nutrition' | 'sourcing';

export const ALL_DETAIL_SECTIONS: readonly DetailSectionKey[] = [
  'ingredients',
  'recipe',
  'nutrition',
  'sourcing',
];

export interface ExpandedSectionsState {
  ingredients: boolean;
  recipe: boolean;
  nutrition: boolean;
  sourcing: boolean;
}

export function createDefaultExpandedSections(): ExpandedSectionsState {
  return {
    ingredients: true,
    recipe: false,
    nutrition: false,
    sourcing: false,
  };
}

export function toggleDetailSection(
  state: ExpandedSectionsState,
  section: DetailSectionKey,
): ExpandedSectionsState {
  return {
    ...state,
    [section]: !state[section],
  };
}

export function areAllDetailSectionsExpanded(state: ExpandedSectionsState): boolean {
  return ALL_DETAIL_SECTIONS.every((key) => state[key]);
}

export function setAllDetailSections(expanded: boolean): ExpandedSectionsState {
  return {
    ingredients: expanded,
    recipe: expanded,
    nutrition: expanded,
    sourcing: expanded,
  };
}

export function getDrinkDetail(itemId: string): DrinkDetail | undefined {
  return DRINK_DETAILS_BY_ID[itemId];
}

export function findPairedMenuItem(allItems: readonly MenuItem[], itemId?: string): MenuItem | undefined {
  if (!itemId) {
    return undefined;
  }
  return allItems.find((item) => item.id === itemId);
}

export function getAdjacentMenuItem(
  items: readonly MenuItem[],
  currentId: string,
  direction: 'prev' | 'next',
): MenuItem | undefined {
  const index = items.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return undefined;
  }
  const targetIndex = direction === 'prev' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= items.length) {
    return undefined;
  }
  return items[targetIndex];
}

export function formatStepNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}
