import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {DrinkDetailModal} from '../../shared/drink-detail-modal';
import {
  ACCENT_TEXT_CLASS,
  MENU_FILTERS,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../../data/zoebrew-data';
import {getAdjacentMenuItem} from '../../data/drink-detail-utils';

@Component({
  selector: 'app-menu',
  imports: [MatIconModule, EditorialImage, DrinkDetailModal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Page Header -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-gutter-xl">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div class="flex flex-col gap-gutter-sm max-w-prose">
            <span class="font-label text-label-md text-secondary uppercase">Brewing Life · Complete Menu</span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Our Menu.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Every drink is crafted to order and 100% non-alcoholic. Select any offering for its story,
              exact house recipe, pairings, and nutritional profile.
            </p>
          </div>
          <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-sage-container text-on-sage-container self-start lg:self-auto shrink-0">
            <mat-icon class="text-label-lg" aria-hidden="true">spa</mat-icon>
            <span class="font-label text-label-md">100% Non-Alcoholic · Made to Order</span>
          </span>
        </div>

        <!-- Category Filter Chips -->
        <div
          class="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter menu by category"
        >
          @for (filter of filters; track filter.id) {
            <button
              type="button"
              (click)="selectFilter(filter.id)"
              [attr.aria-pressed]="selectedCategory() === filter.id"
              class="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              [class]="
                selectedCategory() === filter.id
                  ? 'bg-primary text-on-primary border border-primary'
                  : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
              "
            >
              <span class="font-label text-label-md">{{ filter.label }}</span>
              <span class="font-label text-label-sm opacity-75 tabular-nums">
                {{ getCategoryCount(filter.id) }}
              </span>
            </button>
          }
        </div>
      </section>

      <!-- Menu Product Grid -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        @if (selectedCategory() === 'coffee') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-copper uppercase">
                Specialty Coffee Program · 12 Offerings
              </span>
              <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                A Complete Specialty Coffee Experience.
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                From precision single-origin espresso, americanos, cappuccinos, lattes, flat whites, and
                dark cacao mochas to 18-hour cold brew, flash-chilled iced coffee, iced &amp; flavored
                lattes, seasonal releases, and creative signature coffee pours.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
              Hot · Iced · Sparkling · Seasonal
            </span>
          </div>
        }

        @if (selectedCategory() === 'matcha') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-sage uppercase">
                Matcha &amp; Specialty Tea Program · 9 Offerings
              </span>
              <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                A Premium Tea Experience.
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Traditional stone-milled Uji ceremonial matcha, velvety hot and iced matcha lattes,
                sparkling yuzu creations, fruit-layered matcha pours, cold-steeped green tea
                selections, and charcoal-roasted specialty tea preparations.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
              Traditional · Lattes · Iced · Fruit · Green Tea
            </span>
          </div>
        }

        @if (selectedCategory() === 'boba') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-copper uppercase">
                Boba Tea Program · 9 Offerings
              </span>
              <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                A Creative Bubble Tea Selection.
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Classic and brown sugar milk teas, fruit teas, iced specialty teas, warm tapioca pearls,
                juicy popping boba, specialty toppings (salted cheese foam, grass jelly, crystal pearls),
                and customizable drinks tailored to your exact sweetness and ice.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
              Milk Teas · Fruit Teas · Pearls · Toppings · Custom
            </span>
          </div>
        }

        @if (selectedCategory() === 'kombucha') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-rose uppercase">
                Fermented Tea Program · 7 Offerings
              </span>
              <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                A Selection of Refreshing Fermented Tea Beverages.
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Explore classic raw kombucha, fruit-infused pours, botanical infusions, seasonal
                flavor combinations, and lively sparkling kombucha creations crafted to order.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
              Classic · Fruit · Botanical · Seasonal · Sparkling
            </span>
          </div>
        }

        @if (selectedCategory() === 'smoothies') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-citrus uppercase">
                  Smoothies Bar · 9 Vibrant Offerings
                </span>
                <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                  Fresh, Colorful &amp; Delicious Blended Drinks.
                </h2>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Whole sun-ripened tropical fruits, jewel-toned berries, bright citrus-root blends,
                  velvety creamy creations, emerald fruit-and-vegetable greens, and marbled seasonal
                  orchard smoothies—100% real color from whole botanicals.
                </p>
              </div>
              <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                Tropical · Berry · Citrus · Creamy · Greens · Seasonal
              </span>
            </div>
            <div class="pt-gutter-sm border-t border-outline-variant/70 flex flex-wrap items-center gap-x-gutter-lg gap-y-2">
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-amber-400 border border-black/10" aria-hidden="true"></span>
                Saffron Mango &amp; Turmeric
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-fuchsia-600 border border-black/10" aria-hidden="true"></span>
                Pitaya &amp; Wild Berries
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-purple-800 border border-black/10" aria-hidden="true"></span>
                Amazonian Açaí &amp; Chia
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-orange-500 border border-black/10" aria-hidden="true"></span>
                Valencia Citrus &amp; Carrot
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-emerald-500 border border-black/10" aria-hidden="true"></span>
                Avocado Lime &amp; Spinach Kiwi
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-rose-400 border border-black/10" aria-hidden="true"></span>
                Orchard Peach &amp; Raspberry
              </span>
            </div>
          </div>
        }

        @if (selectedCategory() === 'botanical') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-lavender uppercase">
                  ZoeBrew Botanical Apothecary · 9 Signature Infusions
                </span>
                <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                  Distinctive Botanical &amp; Floral Craft.
                </h2>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Our signature house identity—whole steeped petals, distilled hydrosols, fresh garden
                  herbs, and pressed citrus woven into luminous, 100% non-alcoholic infusions that
                  celebrate aroma, clarity, and natural botanical color.
                </p>
              </div>
              <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                Petals · Herbs · Citrus · Apothecary Elixirs
              </span>
            </div>
            <div class="pt-gutter-sm border-t border-outline-variant/70 flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 font-label text-label-sm text-on-surface-variant">
              <span>Hibiscus</span>
              <span aria-hidden="true">·</span>
              <span>Damascus Rose</span>
              <span aria-hidden="true">·</span>
              <span>Culinary Lavender</span>
              <span aria-hidden="true">·</span>
              <span>Elderflower</span>
              <span aria-hidden="true">·</span>
              <span>White Jasmine</span>
              <span aria-hidden="true">·</span>
              <span>Garden Mint &amp; Lemon Verbena</span>
              <span aria-hidden="true">·</span>
              <span>Ruby Citrus &amp; Rosemary</span>
              <span aria-hidden="true">·</span>
              <span>Orange Blossom &amp; Saffron</span>
            </div>
          </div>
        }

        @if (selectedCategory() === 'refreshers') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-secondary uppercase">
                  Lemonades &amp; Sparkling Refreshers · 9 Bright Creations
                </span>
                <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                  Fresh-Pressed Color, Zest &amp; Crisp Sparkle.
                </h2>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Hand-pressed Meyer lemon and strawberry basil lemonades, zesty citrus limeades,
                  fruit-infused sparklers, crisp botanical fizzes, creative craft sodas, and seasonal
                  coolers—crafted to order over crystal and pebble ice for instant refreshment.
                </p>
              </div>
              <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                Lemonades · Citrus · Sparkling · Craft Sodas · Seasonal
              </span>
            </div>
            <div class="pt-gutter-sm border-t border-outline-variant/70 flex flex-wrap items-center gap-x-gutter-lg gap-y-2">
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-yellow-400 border border-black/10" aria-hidden="true"></span>
                Meyer Lemon &amp; Key Lime
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-rose-500 border border-black/10" aria-hidden="true"></span>
                Strawberry &amp; Watermelon
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-amber-500 border border-black/10" aria-hidden="true"></span>
                Alphonso Mango &amp; Peach
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-emerald-400 border border-black/10" aria-hidden="true"></span>
                Cucumber &amp; Elderflower
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-red-600 border border-black/10" aria-hidden="true"></span>
                Sicilian Blood Orange
              </span>
              <span class="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
                <span class="h-3 w-3 rounded-full bg-purple-700 border border-black/10" aria-hidden="true"></span>
                Blackberry &amp; Garden Sage
              </span>
            </div>
          </div>
        }

        @if (selectedCategory() === 'mocktails') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-rose uppercase">
                  Zero-Proof Mocktail Lounge · 9 Crafted Creations
                </span>
                <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                  Sophisticated 0.0% ABV Mixology &amp; Artisan Glassware.
                </h2>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Botanical spritzes, tropical mules and mojitos, bitter-citrus aperitifs, velvet
                  floral sours, celebratory sparkling royales, fruit punches, and espresso nightcaps—
                  shaken, stirred, and garnished to order without a drop of alcohol.
                </p>
              </div>
              <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                Botanical · Tropical · Citrus · Floral · Sparkling · Evening
              </span>
            </div>
            <div class="pt-gutter-sm border-t border-outline-variant/70 flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 font-label text-label-sm text-on-surface-variant">
              <span>Chilled Crystal Coupe</span>
              <span aria-hidden="true">·</span>
              <span>Slender Champagne Flute</span>
              <span aria-hidden="true">·</span>
              <span>Italian Balloon Aperitif</span>
              <span aria-hidden="true">·</span>
              <span>Hammered Copper Mug</span>
              <span aria-hidden="true">·</span>
              <span>Cut-Crystal Highball</span>
              <span aria-hidden="true">·</span>
              <span>Expressed Oils &amp; Edible Botanicals</span>
            </div>
          </div>
        }

        <div class="mb-gutter-lg flex items-center justify-between gap-gutter-md">
          <p class="font-label text-label-sm text-on-surface-variant tabular-nums">
            Showing {{ filteredItems().length }}
            {{ filteredItems().length === 1 ? 'offering' : 'offerings' }}
          </p>
          @if (selectedCategory() !== 'all') {
            <button
              type="button"
              (click)="selectFilter('all')"
              class="font-label text-label-sm text-primary hover:text-secondary underline underline-offset-4 transition-colors"
            >
              Clear filter
            </button>
          }
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          @for (item of filteredItems(); track item.id) {
            <button
              type="button"
              (click)="openDetail(item)"
              class="group h-full w-full text-left flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            >
              <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <app-editorial-image
                  [src]="item.imageUrl"
                  [alt]="item.imageAlt"
                  imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </div>
              <div class="flex flex-col justify-between gap-gutter-md p-gutter-lg flex-1 w-full">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm uppercase" [class]="accentClass[item.accentTone]">
                    {{ item.categoryLabel }}
                  </span>
                  <div class="flex items-baseline justify-between gap-gutter-sm">
                    <h2 class="font-headline text-title-lg text-on-surface">{{ item.name }}</h2>
                    <span class="font-label text-title-md font-semibold text-primary tabular-nums shrink-0">
                      \${{ formatPrice(item.price) }}
                    </span>
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                    {{ item.description }}
                  </p>
                </div>
                <div class="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span class="font-label text-label-sm text-on-surface-variant">{{ item.serving }}</span>
                  <span
                    class="font-label text-label-sm"
                    [class]="item.dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'"
                  >
                    {{ item.dietary }}
                  </span>
                </div>
              </div>
            </button>
          }
        </div>
      </section>

      <!-- Rich Drink & Culinary Dossier Modal -->
      @if (activeItem(); as item) {
        <app-drink-detail-modal
          [item]="item"
          [allItems]="allItems"
          [hasPrevious]="hasPrevious()"
          [hasNext]="hasNext()"
          (closed)="closeDetail()"
          (selectItem)="openDetail($event)"
          (navigate)="navigateActiveItem($event)"
        />
      }
    </div>
  `,
})
export class Menu {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly allItems = MENU_ITEMS;
  readonly filters = MENU_FILTERS;
  readonly accentClass = ACCENT_TEXT_CLASS;

  readonly selectedCategory = signal<MenuCategoryId>('all');
  readonly activeItem = signal<MenuItem | null>(null);

  readonly filteredItems = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === category);
  });

  private readonly activeNavigationList = computed(() => {
    const active = this.activeItem();
    const filtered = this.filteredItems();
    if (active && filtered.some((item) => item.id === active.id)) {
      return filtered;
    }
    return MENU_ITEMS;
  });

  readonly hasPrevious = computed(() => {
    const active = this.activeItem();
    if (!active) {
      return false;
    }
    return Boolean(getAdjacentMenuItem(this.activeNavigationList(), active.id, 'prev'));
  });

  readonly hasNext = computed(() => {
    const active = this.activeItem();
    if (!active) {
      return false;
    }
    return Boolean(getAdjacentMenuItem(this.activeNavigationList(), active.id, 'next'));
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const param = params.get('category');
      const isValid = MENU_FILTERS.some((f) => f.id === param);
      this.selectedCategory.set(isValid ? (param as MenuCategoryId) : 'all');

      const itemParam = params.get('item');
      if (itemParam) {
        const matched = MENU_ITEMS.find((entry) => entry.id === itemParam);
        if (matched) {
          this.activeItem.set(matched);
        }
      }
    });
  }

  selectFilter(id: MenuCategoryId): void {
    this.selectedCategory.set(id);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: id === 'all' ? {} : { category: id },
      replaceUrl: true,
    });
  }

  getCategoryCount(id: MenuCategoryId): number {
    if (id === 'all') {
      return MENU_ITEMS.length;
    }
    return MENU_ITEMS.filter((item) => item.category === id).length;
  }

  formatPrice(value: number): string {
    return value.toFixed(2);
  }

  openDetail(item: MenuItem): void {
    this.activeItem.set(item);
  }

  closeDetail(): void {
    this.activeItem.set(null);
  }

  navigateActiveItem(direction: 'prev' | 'next'): void {
    const current = this.activeItem();
    if (!current) {
      return;
    }
    const adjacent = getAdjacentMenuItem(this.activeNavigationList(), current.id, direction);
    if (adjacent) {
      this.activeItem.set(adjacent);
    }
  }
}
