import {ChangeDetectionStrategy, Component, computed, effect, inject, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {MenuSubnav} from '../../shared/menu-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ACCENT_TEXT_CLASS, MENU_FILTERS, MENU_ITEMS, MenuItem} from '../../data/zoebrew-data';
import {
  findPairedMenuItem,
  formatStepNumber,
  getAdjacentMenuItem,
  getDrinkDetail,
} from '../../data/drink-detail-utils';

interface SensoryBar {
  label: string;
  value: number;
}

interface NutritionRow {
  label: string;
  value: string;
  indented?: boolean;
}

const SENSORY_SCALE = [1, 2, 3, 4, 5] as const;

@Component({
  selector: 'app-menu-item-detail',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, MenuSubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      @if (item(); as current) {
        <!-- Top Breadcrumb & Category Sub-Navigation Bar -->
        <section class="bg-surface border-b border-outline-variant">
          <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
            <app-breadcrumbs [items]="breadcrumbItems()" />
            <app-menu-subnav [activeCategory]="current.category" />

            <!-- Editorial Split Hero -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pt-gutter-md">
              <div class="lg:col-span-5 aspect-[4/3] w-full rounded-2xl bg-surface-container overflow-hidden border border-outline-variant/60 shadow-sm">
                <app-editorial-image
                  [src]="current.imageUrl"
                  [alt]="current.imageAlt"
                  loading="eager"
                />
              </div>

              <div class="lg:col-span-7 flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1">
                  <span
                    class="font-label text-label-sm uppercase"
                    [class]="accentClass[current.accentTone]"
                  >
                    {{ current.categoryLabel }}
                  </span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span class="font-label text-label-sm text-on-surface-variant">
                    {{ current.category === 'food' ? 'Culinary Dossier' : 'Beverage Dossier' }}
                  </span>
                </div>

                <div class="flex flex-wrap items-baseline justify-between gap-gutter-md">
                  <h1 class="font-display text-display-md md:text-display-lg text-primary text-balance">
                    {{ current.name }}
                  </h1>
                  <span class="font-headline text-headline-sm text-primary tabular-nums shrink-0">
                    \${{ formatPrice(current.price) }}
                  </span>
                </div>

                <p class="font-body text-body-lg text-on-surface-variant leading-relaxed text-pretty max-w-prose">
                  {{ current.description }}
                </p>

                <!-- Serving, Dietary & Caffeine Line -->
                <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-md text-on-surface-variant">
                  <span>{{ current.serving }}</span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span [class]="current.dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'">
                    {{ current.dietary }}
                  </span>
                  @if (current.caffeine) {
                    <span aria-hidden="true" class="text-outline">·</span>
                    <span>{{ current.caffeine }}</span>
                  }
                </div>

                <!-- Tasting Notes -->
                @if (detail(); as d) {
                  <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-1.5">
                    <span class="font-label text-label-sm text-on-surface uppercase">Tasting Notes</span>
                    <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-body text-body-md text-on-surface">
                      @for (note of d.tastingNotes; track $index; let last = $last) {
                        <span>{{ note }}</span>
                        @if (!last) {
                          <span aria-hidden="true" class="text-outline">·</span>
                        }
                      }
                    </div>
                  </div>

                  <!-- Craft & Service Specs Grid -->
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-outline-variant">
                    <div class="flex flex-col gap-1">
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                        <mat-icon class="text-body-md text-primary" aria-hidden="true">thermostat</mat-icon>
                        <span>Serve Temp</span>
                      </span>
                      <span class="font-body text-body-sm font-medium text-on-surface">{{ d.servingTemp }}</span>
                    </div>

                    <div class="flex flex-col gap-1">
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                        <mat-icon class="text-body-md text-primary" aria-hidden="true">schedule</mat-icon>
                        <span>Craft Time</span>
                      </span>
                      <span class="font-body text-body-sm font-medium text-on-surface">{{ d.prepTime }}</span>
                    </div>

                    <div class="flex flex-col gap-1">
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                        <mat-icon class="text-body-md text-primary" aria-hidden="true">
                          {{ current.category === 'food' ? 'bakery_dining' : 'local_bar' }}
                        </mat-icon>
                        <span>{{ current.category === 'food' ? 'Presentation' : 'Glassware' }}</span>
                      </span>
                      <span class="font-body text-body-sm font-medium text-on-surface">{{ d.vessel }}</span>
                    </div>

                    <div class="flex flex-col gap-1">
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                        <mat-icon class="text-body-md text-primary" aria-hidden="true">wb_sunny</mat-icon>
                        <span>Ideal Moment</span>
                      </span>
                      <span class="font-body text-body-sm font-medium text-on-surface">{{ d.bestTimeOfDay }}</span>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </section>

        @if (detail(); as d) {
          <!-- Story, Sensory Profile & Best Way to Enjoy -->
          <section class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div class="flex flex-col gap-gutter-xs">
                  <div class="inline-flex items-center gap-2 text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">auto_stories</mat-icon>
                    <h2 class="font-headline text-headline-sm text-on-surface">Inspiration &amp; Story</h2>
                  </div>
                  <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                    {{ d.inspiration }}
                  </p>
                </div>

                <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <div class="inline-flex items-center gap-2 text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">
                      {{ current.category === 'food' ? 'restaurant' : 'local_cafe' }}
                    </mat-icon>
                    <h2 class="font-headline text-title-lg text-on-surface">
                      {{ current.category === 'food' ? 'Best Way to Enjoy It' : 'Best Way to Drink It' }}
                    </h2>
                  </div>
                  <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                    {{ d.bestWayToEnjoy }}
                  </p>
                </div>
              </div>

              <!-- Sensory Profile Card -->
              <div class="lg:col-span-5 rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <h2 class="font-headline text-title-lg text-on-surface">Flavor &amp; Sensory Profile</h2>
                <div class="flex flex-col gap-gutter-sm">
                  @for (bar of sensoryBars(); track bar.label) {
                    <div class="flex flex-col gap-1.5">
                      <div class="flex items-center justify-between font-label text-label-sm">
                        <span class="text-on-surface-variant">{{ bar.label }}</span>
                        <span class="text-on-surface tabular-nums font-medium">{{ bar.value }}/5</span>
                      </div>
                      <div
                        class="grid grid-cols-5 gap-1.5"
                        role="img"
                        [attr.aria-label]="bar.label + ' ' + bar.value + ' out of 5'"
                      >
                        @for (step of sensoryScale; track step) {
                          <span
                            class="h-2 rounded-full transition-colors"
                            [class]="step <= bar.value ? 'bg-primary' : 'bg-surface-container'"
                          ></span>
                        }
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- House Recipe & Exact Ingredients (Full-Page Layout — No Hidden Modals!) -->
            <div class="pt-gutter-xl border-t border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <!-- Ingredients + Batch Scaler -->
              <div class="lg:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                  <div class="flex items-center gap-2">
                    <mat-icon class="text-title-md text-primary" aria-hidden="true">checklist</mat-icon>
                    <h2 class="font-headline text-title-lg text-on-surface">Ingredients</h2>
                  </div>

                  <div
                    class="inline-flex rounded-lg border border-outline-variant bg-surface p-0.5"
                    role="group"
                    aria-label="Scale recipe servings"
                  >
                    <button
                      type="button"
                      (click)="setBatchScale(1)"
                      [attr.aria-pressed]="batchScale() === 1"
                      class="px-3 py-1 rounded-md font-label text-label-sm transition-colors"
                      [class]="
                        batchScale() === 1
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      "
                    >
                      1× Serving
                    </button>
                    <button
                      type="button"
                      (click)="setBatchScale(2)"
                      [attr.aria-pressed]="batchScale() === 2"
                      class="px-3 py-1 rounded-md font-label text-label-sm transition-colors"
                      [class]="
                        batchScale() === 2
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      "
                    >
                      2× Batch
                    </button>
                  </div>
                </div>

                <ul class="divide-y divide-outline-variant/60">
                  @for (ingredient of d.ingredients; track $index) {
                    <li class="py-2.5 flex items-baseline justify-between gap-gutter-md">
                      <div class="flex flex-wrap items-baseline gap-x-2 min-w-0">
                        <span class="font-body text-body-sm sm:text-body-md text-on-surface">
                          {{ ingredient.name }}
                        </span>
                        @if (ingredient.role) {
                          <span class="font-label text-label-sm text-on-surface-variant">
                            · {{ ingredient.role }}
                          </span>
                        }
                      </div>
                      <span class="font-label text-label-md text-primary font-medium tabular-nums shrink-0 text-right">
                        {{ batchScale() === 1 ? ingredient.amount1x : ingredient.amount2x }}
                      </span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Step-by-Step Method + Barista Tip -->
              <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div class="flex items-center gap-2">
                  <mat-icon class="text-title-md text-primary" aria-hidden="true">menu_book</mat-icon>
                  <h2 class="font-headline text-headline-sm text-on-surface">Exact Step-by-Step House Recipe</h2>
                </div>

                <ol class="flex flex-col gap-gutter-md">
                  @for (step of d.steps; track $index; let idx = $index) {
                    <li class="flex items-start gap-gutter-md">
                      <span class="font-headline text-title-md text-primary tabular-nums shrink-0 pt-0.5" aria-hidden="true">
                        {{ formatStep(idx) }}
                      </span>
                      <div class="flex flex-col gap-1 flex-1 min-w-0 pb-gutter-md border-b border-outline-variant/60">
                        <div class="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 class="font-headline text-title-md text-on-surface">{{ step.title }}</h3>
                          @if (step.duration) {
                            <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                              {{ step.duration }}
                            </span>
                          }
                        </div>
                        <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                          {{ step.instruction }}
                        </p>
                      </div>
                    </li>
                  }
                </ol>

                <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                  <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">lightbulb</mat-icon>
                  <div class="flex flex-col gap-1">
                    <span class="font-label text-label-sm text-primary uppercase">
                      {{ current.category === 'food' ? 'Baker’s Note' : 'Barista’s Tip' }}
                    </span>
                    <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant text-pretty">
                      {{ d.baristaTip }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Nutrition & Sourcing Two-Column Band -->
            <div class="pt-gutter-xl border-t border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <!-- Nutrition Panel -->
              <div class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-secondary uppercase">Nutrition Facts (Est.)</span>
                    <h2 class="font-headline text-title-lg text-on-surface">{{ d.nutrition.servingSize }}</h2>
                  </div>
                  <span class="font-headline text-headline-sm text-primary tabular-nums">
                    {{ d.nutrition.calories }} kcal
                  </span>
                </div>

                <dl class="divide-y divide-outline-variant/60">
                  @for (row of nutritionRows(); track row.label) {
                    <div class="py-2 flex items-baseline justify-between gap-gutter-md">
                      <dt
                        class="font-body text-body-sm"
                        [class]="row.indented ? 'pl-4 text-on-surface-variant' : 'text-on-surface font-medium'"
                      >
                        {{ row.label }}
                      </dt>
                      <dd class="font-label text-label-md text-on-surface tabular-nums">
                        {{ row.value }}
                      </dd>
                    </div>
                  }
                </dl>

                <div class="pt-gutter-xs flex flex-col gap-1">
                  <p class="font-body text-body-sm text-on-surface">
                    <span class="font-semibold">Allergens:</span> {{ d.nutrition.allergens }}
                  </p>
                  <p class="font-label text-label-sm text-on-surface-variant">
                    Estimated per standard house recipe; values vary with milk or sweetness modifications.
                  </p>
                </div>
              </div>

              <!-- Origin, Botanical Sourcing & Customizations -->
              <div class="lg:col-span-6 flex flex-col gap-gutter-lg">
                <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <div class="inline-flex items-center gap-2 text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">spa</mat-icon>
                    <h2 class="font-headline text-title-lg text-on-surface">Origin &amp; Botanical Sourcing</h2>
                  </div>
                  <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                    {{ d.sourcing }}
                  </p>
                </div>

                <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-primary uppercase">Make It Yours</span>
                  <ul class="flex flex-col gap-2">
                    @for (option of d.customizations; track $index) {
                      <li class="flex items-start gap-2 font-body text-body-sm sm:text-body-md text-on-surface-variant">
                        <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">tune</mat-icon>
                        <span>{{ option }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </div>

            <!-- Suggested Pairings (Real Route Links!) -->
            <div class="pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-md">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h2 class="font-headline text-headline-sm text-on-surface">Suggested Pairings</h2>
                <span class="font-label text-label-sm text-on-surface-variant">
                  Open any paired item’s dedicated dossier
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                @for (pairing of resolvedPairings(); track $index) {
                  @if (pairing.linkedItem; as linked) {
                    <a
                      [routerLink]="['/menu/item', linked.id]"
                      class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-start gap-gutter-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <div class="w-16 h-16 rounded-lg overflow-hidden bg-surface-container shrink-0">
                        <app-editorial-image [src]="linked.imageUrl" [alt]="linked.imageAlt" />
                      </div>
                      <div class="flex flex-col gap-1 min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                          <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors truncate">
                            {{ pairing.name }}
                          </span>
                          <mat-icon class="text-body-md text-primary shrink-0" aria-hidden="true">arrow_forward</mat-icon>
                        </div>
                        <span class="font-label text-label-sm text-primary tabular-nums">
                          \${{ formatPrice(linked.price) }} · {{ linked.categoryLabel }}
                        </span>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ pairing.reason }}
                        </p>
                      </div>
                    </a>
                  } @else {
                    <div class="rounded-xl border border-outline-variant bg-surface-container-low/50 p-gutter-md flex flex-col gap-1">
                      <span class="font-headline text-title-md text-on-surface">{{ pairing.name }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                        {{ pairing.reason }}
                      </p>
                    </div>
                  }
                }
              </div>
            </div>

            <!-- Previous / Next Offering Navigation -->
            <nav
              aria-label="Adjacent menu offerings"
              class="pt-gutter-xl border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              @if (previousItem(); as prev) {
                <a
                  [routerLink]="['/menu/item', prev.id]"
                  class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center gap-gutter-md transition-colors"
                >
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_back</mat-icon>
                  <div class="flex flex-col min-w-0">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Previous in {{ categoryLabel() }}</span>
                    <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                      {{ prev.name }}
                    </span>
                  </div>
                </a>
              } @else {
                <div></div>
              }

              @if (nextItem(); as next) {
                <a
                  [routerLink]="['/menu/item', next.id]"
                  class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center justify-end gap-gutter-md text-right transition-colors"
                >
                  <div class="flex flex-col min-w-0">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Next in {{ categoryLabel() }}</span>
                    <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                      {{ next.name }}
                    </span>
                  </div>
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_forward</mat-icon>
                </a>
              }
            </nav>
          </section>
        }
      } @else {
        <!-- Not Found Fallback -->
        <section class="max-w-3xl mx-auto px-page-margin py-section-md text-center flex flex-col items-center gap-gutter-md">
          <mat-icon class="text-display-sm text-on-surface-variant" aria-hidden="true">local_cafe</mat-icon>
          <h1 class="font-headline text-headline-md text-on-surface">Offering Not Found</h1>
          <p class="font-body text-body-md text-on-surface-variant">
            The beverage or pastry you requested could not be found. Browse our complete menu to explore every offering.
          </p>
          <a
            routerLink="/menu"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">restaurant_menu</mat-icon>
            <span>Return to Menu</span>
          </a>
        </section>
      }
    </div>
  `,
})
export class MenuItemDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly sensoryScale = SENSORY_SCALE;
  readonly batchScale = signal<1 | 2>(1);

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly item = computed<MenuItem | undefined>(() => {
    const id = this.paramMap().get('id');
    return id ? MENU_ITEMS.find((entry) => entry.id === id) : undefined;
  });

  readonly detail = computed(() => {
    const current = this.item();
    return current ? getDrinkDetail(current.id) : undefined;
  });

  readonly categoryLabel = computed(() => {
    const current = this.item();
    if (!current) {
      return 'Menu';
    }
    return MENU_FILTERS.find((f) => f.id === current.category)?.label ?? current.categoryLabel;
  });

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const current = this.item();
    if (!current) {
      return [{label: 'Home', path: '/'}, {label: 'Menu', path: '/menu'}];
    }
    return [
      {label: 'Home', path: '/'},
      {label: 'Menu', path: '/menu'},
      {label: this.categoryLabel(), path: `/menu/${current.category}`},
      {label: current.name},
    ];
  });

  private readonly categoryItems = computed(() => {
    const current = this.item();
    if (!current) {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((entry) => entry.category === current.category);
  });

  readonly previousItem = computed(() => {
    const current = this.item();
    return current ? getAdjacentMenuItem(this.categoryItems(), current.id, 'prev') : undefined;
  });

  readonly nextItem = computed(() => {
    const current = this.item();
    return current ? getAdjacentMenuItem(this.categoryItems(), current.id, 'next') : undefined;
  });

  readonly sensoryBars = computed<SensoryBar[]>(() => {
    const d = this.detail();
    if (!d) {
      return [];
    }
    return [
      {label: 'Sweetness', value: d.sensory.sweetness},
      {label: 'Brightness', value: d.sensory.brightness},
      {label: 'Richness', value: d.sensory.richness},
      {label: 'Aroma', value: d.sensory.aroma},
    ];
  });

  readonly resolvedPairings = computed(() => {
    const d = this.detail();
    if (!d) {
      return [];
    }
    return d.pairings.map((pairing) => ({
      ...pairing,
      linkedItem: findPairedMenuItem(MENU_ITEMS, pairing.itemId),
    }));
  });

  readonly nutritionRows = computed<NutritionRow[]>(() => {
    const d = this.detail();
    if (!d) {
      return [];
    }
    const n = d.nutrition;
    return [
      {label: 'Total Fat', value: `${n.totalFatG} g`},
      {label: 'Saturated Fat', value: `${n.saturatedFatG} g`, indented: true},
      {label: 'Total Carbohydrates', value: `${n.carbsG} g`},
      {label: 'Dietary Fiber', value: `${n.fiberG} g`, indented: true},
      {label: 'Total Sugars', value: `${n.sugarsG} g`, indented: true},
      {label: 'Added Sugars', value: `${n.addedSugarsG} g`, indented: true},
      {label: 'Protein', value: `${n.proteinG} g`},
      {label: 'Sodium', value: `${n.sodiumMg} mg`},
      {label: 'Caffeine', value: `${n.caffeineMg} mg`},
    ];
  });

  constructor() {
    effect(() => {
      const current = this.item();
      this.batchScale.set(1);
      if (current) {
        this.titleService.setTitle(`${current.name} — ZoeBrew Menu | Brewing Life.`);
      }
    });
  }

  setBatchScale(scale: 1 | 2): void {
    this.batchScale.set(scale);
  }

  formatPrice(value: number): string {
    return value.toFixed(2);
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
