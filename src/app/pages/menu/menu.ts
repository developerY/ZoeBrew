import {ChangeDetectionStrategy, Component, computed, effect, inject} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {MenuSubnav} from '../../shared/menu-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  ACCENT_TEXT_CLASS,
  MENU_FILTERS,
  MENU_ITEMS,
  MenuCategoryId,
} from '../../data/zoebrew-data';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, MenuSubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Page Header, Breadcrumbs & Architectural Category Sub-Navigation -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
        <div class="flex flex-col gap-gutter-md">
          <app-breadcrumbs [items]="breadcrumbItems()" />

          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pt-gutter-xs">
            <div class="flex flex-col gap-gutter-xs max-w-prose">
              <span class="font-label text-label-md text-secondary uppercase">
                Brewing Life · {{ selectedCategory() === 'all' ? 'Complete Menu' : activeCategoryLabel() }}
              </span>
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                {{ selectedCategory() === 'all' ? 'Our Menu.' : activeCategoryLabel() + '.' }}
              </h1>
              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                Every drink is crafted to order and 100% non-alcoholic. Open any offering for its full
                editorial dossier, exact house recipe, sensory profile, pairings, and nutrition.
              </p>
            </div>
            <div class="flex items-center gap-2 font-label text-label-sm text-primary self-start lg:self-auto shrink-0">
              <mat-icon class="text-body-lg" aria-hidden="true">spa</mat-icon>
              <span>100% Non-Alcoholic · Made to Order</span>
            </div>
          </div>

          <!-- Real Route-Backed Category Sub-Navigation -->
          <div class="pt-gutter-sm">
            <app-menu-subnav [activeCategory]="selectedCategory()" />
          </div>
        </div>
      </section>

      <!-- Menu Product Grid -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        @if (selectedCategory() === 'coffee') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-copper uppercase">
                Specialty Coffee Program · {{ filteredItems().length }} Offerings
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
                Matcha &amp; Specialty Tea Program · {{ filteredItems().length }} Offerings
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
                Boba Tea Program · {{ filteredItems().length }} Offerings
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
                Fermented Tea Program · {{ filteredItems().length }} Offerings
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
                  Smoothies Bar · {{ filteredItems().length }} Vibrant Offerings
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
          </div>
        }

        @if (selectedCategory() === 'botanical') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-lavender uppercase">
                  ZoeBrew Botanical Apothecary · {{ filteredItems().length }} Signature Infusions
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
          </div>
        }

        @if (selectedCategory() === 'refreshers') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-secondary uppercase">
                  Lemonades &amp; Sparkling Refreshers · {{ filteredItems().length }} Bright Creations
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
          </div>
        }

        @if (selectedCategory() === 'mocktails') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-rose uppercase">
                  Zero-Proof Mocktail Lounge · {{ filteredItems().length }} Crafted Creations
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
          </div>
        }

        @if (selectedCategory() === 'food') {
          <div class="mb-gutter-xl rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-copper uppercase">
                Bakery &amp; Accompaniments · {{ filteredItems().length }} Offerings
              </span>
              <h2 class="font-headline text-headline-sm text-on-surface text-balance">
                Artisan Pastries &amp; Light Café Pairings.
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Laminated croissants, botanical macarons, and crisp seasonal bakes calibrated to
                complement espresso, ceremonial matcha, fermented teas, and zero-proof pours.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
              Baked Daily · Paired for Beverage Craft
            </span>
          </div>
        }

        <div class="mb-gutter-lg flex items-center justify-between gap-gutter-md">
          <p class="font-label text-label-sm text-on-surface-variant tabular-nums">
            Showing {{ filteredItems().length }}
            {{ filteredItems().length === 1 ? 'offering' : 'offerings' }}
          </p>
          @if (selectedCategory() !== 'all') {
            <a
              routerLink="/menu"
              class="font-label text-label-sm text-primary hover:text-secondary underline underline-offset-4 transition-colors"
            >
              View all offerings
            </a>
          }
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          @for (item of filteredItems(); track item.id) {
            <a
              [routerLink]="['/menu/item', item.id]"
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
                    <h2 class="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors">
                      {{ item.name }}
                    </h2>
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
                    class="inline-flex items-center gap-1 font-label text-label-sm"
                    [class]="item.dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'"
                  >
                    <span>{{ item.dietary }}</span>
                    <mat-icon class="text-body-sm opacity-75 group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </span>
                </div>
              </div>
            </a>
          }
        </div>
      </section>
    </div>
  `,
})
export class Menu {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);

  readonly accentClass = ACCENT_TEXT_CLASS;

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  private readonly queryParamMap = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  readonly selectedCategory = computed<MenuCategoryId>(() => {
    const pathParam = this.paramMap().get('category');
    if (pathParam && MENU_FILTERS.some((f) => f.id === pathParam && f.id !== 'all')) {
      return pathParam as MenuCategoryId;
    }
    const queryParam = this.queryParamMap().get('category');
    if (queryParam && MENU_FILTERS.some((f) => f.id === queryParam)) {
      return queryParam as MenuCategoryId;
    }
    return 'all';
  });

  readonly activeCategoryLabel = computed(() => {
    const cat = this.selectedCategory();
    return MENU_FILTERS.find((f) => f.id === cat)?.label ?? 'All Offerings';
  });

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const cat = this.selectedCategory();
    if (cat === 'all') {
      return [{label: 'Home', path: '/'}, {label: 'Menu'}];
    }
    return [
      {label: 'Home', path: '/'},
      {label: 'Menu', path: '/menu'},
      {label: this.activeCategoryLabel()},
    ];
  });

  readonly filteredItems = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === category);
  });

  constructor() {
    effect(() => {
      const cat = this.selectedCategory();
      const label = this.activeCategoryLabel();
      this.titleService.setTitle(
        cat === 'all'
          ? 'Our Menu — ZoeBrew | Brewing Life.'
          : `${label} Menu — ZoeBrew | Brewing Life.`,
      );
    });

    // Cleanly redirect legacy ?item=... or ?category=... URLs to canonical paths
    this.route.queryParamMap.subscribe((params) => {
      const itemParam = params.get('item');
      if (itemParam && MENU_ITEMS.some((entry) => entry.id === itemParam)) {
        this.router.navigate(['/menu/item', itemParam], {replaceUrl: true});
        return;
      }
      const catParam = params.get('category');
      if (
        catParam &&
        !this.route.snapshot.paramMap.get('category') &&
        MENU_FILTERS.some((f) => f.id === catParam && f.id !== 'all')
      ) {
        this.router.navigate(['/menu', catParam], {replaceUrl: true});
      }
    });
  }

  formatPrice(value: number): string {
    return value.toFixed(2);
  }
}
