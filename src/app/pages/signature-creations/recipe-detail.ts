import {ChangeDetectionStrategy, Component, computed, effect, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {SignatureSubnav} from '../../shared/signature-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ACCENT_TEXT_CLASS} from '../../data/zoebrew-data';
import {
  COLLECTION_NOTES,
  SIGNATURE_RECIPES,
  SignatureRecipe,
  getAdjacentRecipe,
  getRecipeCategoryById,
} from '../../data/signature-recipes-data';
import {formatStepNumber} from '../../data/drink-detail-utils';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, SignatureSubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      @if (recipe(); as current) {
        <!-- Editorial Header, Breadcrumbs & Section Subnav -->
        <section class="bg-surface border-b border-outline-variant">
          <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
            <app-breadcrumbs [items]="breadcrumbItems()" />
            <app-signature-subnav />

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
                  <span class="font-label text-label-md font-semibold text-primary tabular-nums">
                    Recipe {{ current.code }}
                  </span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span
                    class="font-label text-label-sm uppercase"
                    [class]="accentClass[current.accentTone]"
                  >
                    {{ current.categoryLabel }}
                  </span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span class="font-label text-label-sm text-on-surface-variant">
                    Single-Serving Prototype
                  </span>
                </div>

                <h1 class="font-display text-display-md md:text-display-lg text-primary text-balance">
                  {{ current.name }}
                </h1>

                <p class="font-body text-body-lg text-on-surface-variant leading-relaxed text-pretty max-w-prose">
                  {{ current.inspiration }}
                </p>

                <div class="flex flex-wrap items-center gap-x-gutter-md gap-y-2 font-label text-label-md text-on-surface-variant">
                  <span class="inline-flex items-center gap-1.5 text-on-surface font-medium">
                    <mat-icon class="text-body-lg text-primary" aria-hidden="true">straighten</mat-icon>
                    <span>Yield: {{ current.yield }}</span>
                  </span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span class="text-primary tabular-nums">Est. {{ current.nutrition.calories }} kcal</span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span class="tabular-nums">
                    {{ current.nutrition.caffeine ? 'Caffeine ' + current.nutrition.caffeine : 'Caffeine-Free' }}
                  </span>
                </div>

                <!-- 6-Metric Estimated Nutrition Strip -->
                <div class="grid grid-cols-3 sm:grid-cols-6 gap-gutter-sm py-gutter-md border-y border-outline-variant">
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Calories</span>
                    <span class="font-headline text-title-md text-primary tabular-nums">
                      {{ current.nutrition.calories }} kcal
                    </span>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Protein</span>
                    <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                      {{ current.nutrition.protein }}
                    </span>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Carbs</span>
                    <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                      {{ current.nutrition.carbs }}
                    </span>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Sugars</span>
                    <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                      {{ current.nutrition.sugars }}
                    </span>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Fat</span>
                    <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                      {{ current.nutrition.fat }}
                    </span>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <span class="font-label text-label-sm text-on-surface-variant uppercase">Caffeine</span>
                    <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                      {{ current.nutrition.caffeine ?? '0 mg' }}
                    </span>
                  </div>
                </div>

                <!-- Direct Academy Masterclass Cross-Link -->
                <div class="flex flex-wrap items-center gap-gutter-md">
                  <a
                    [routerLink]="['/our-story/academy/masterclasses', current.categoryId]"
                    class="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline underline-offset-4"
                  >
                    <mat-icon class="text-body-lg" aria-hidden="true">school</mat-icon>
                    <span>Study the {{ current.categoryLabel }} Masterclass</span>
                    <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Measured Ingredients & Preparation Method -->
        <section class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <!-- Ingredients Column -->
            <div class="lg:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div class="flex items-baseline justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                <div class="inline-flex items-center gap-2 text-primary">
                  <mat-icon class="text-title-md" aria-hidden="true">checklist</mat-icon>
                  <h2 class="font-headline text-title-lg text-on-surface">Measured Ingredients</h2>
                </div>
                <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {{ current.ingredients.length }} items
                </span>
              </div>

              <ul class="divide-y divide-outline-variant/60">
                @for (ingredient of current.ingredients; track $index) {
                  <li class="py-2.5 flex items-start gap-2.5">
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      check_circle_outline
                    </mat-icon>
                    <span class="font-body text-body-sm sm:text-body-md text-on-surface text-pretty">
                      {{ ingredient }}
                    </span>
                  </li>
                }
              </ul>
            </div>

            <!-- Method & Pairing Column -->
            <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div class="inline-flex items-center gap-2 text-primary">
                <mat-icon class="text-title-md" aria-hidden="true">menu_book</mat-icon>
                <h2 class="font-headline text-headline-sm text-on-surface">Preparation Method</h2>
              </div>

              <ol class="flex flex-col gap-gutter-md">
                @for (step of current.methodSteps; track $index; let idx = $index) {
                  <li class="flex items-start gap-gutter-md">
                    <span class="font-headline text-title-md text-primary tabular-nums shrink-0 pt-0.5" aria-hidden="true">
                      {{ formatStep(idx) }}
                    </span>
                    <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty pb-gutter-md border-b border-outline-variant/60 flex-1">
                      {{ step }}
                    </p>
                  </li>
                }
              </ol>

              <!-- Pair With -->
              <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">restaurant</mat-icon>
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-primary uppercase">Pair With</span>
                  <p class="font-body text-body-md text-on-surface text-pretty">{{ current.pairWith }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Category Tradition, Service & Allergen Notes -->
          @if (category(); as cat) {
            <div class="pt-gutter-xl border-t border-outline-variant grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
              <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-2">
                <span class="font-label text-label-sm text-primary uppercase">
                  {{ cat.title }} · Tradition &amp; Inspiration
                </span>
                <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                  {{ cat.traditionAndInspiration }}
                </p>
              </div>
              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-2">
                <span class="font-label text-label-sm text-secondary uppercase">
                  ZoeBrew Service &amp; Allergen Notes
                </span>
                <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                  {{ cat.serviceNotes }}
                </p>
                <p class="font-label text-label-sm text-on-surface-variant pt-2 border-t border-outline-variant/60">
                  {{ collectionNotes.nutritionNote }}
                </p>
              </div>
            </div>
          }

          <!-- Previous / Next Recipe Navigation -->
          <nav
            aria-label="Adjacent signature recipes"
            class="pt-gutter-xl border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
          >
            @if (previousRecipe(); as prev) {
              <a
                [routerLink]="['/signature-creations/recipes', prev.code]"
                class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center gap-gutter-md transition-colors"
              >
                <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_back</mat-icon>
                <div class="flex flex-col min-w-0">
                  <span class="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    Previous · {{ prev.code }}
                  </span>
                  <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                    {{ prev.name }}
                  </span>
                </div>
              </a>
            } @else {
              <div></div>
            }

            @if (nextRecipe(); as next) {
              <a
                [routerLink]="['/signature-creations/recipes', next.code]"
                class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center justify-end gap-gutter-md text-right transition-colors"
              >
                <div class="flex flex-col min-w-0">
                  <span class="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    Next · {{ next.code }}
                  </span>
                  <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                    {{ next.name }}
                  </span>
                </div>
                <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_forward</mat-icon>
              </a>
            }
          </nav>
        </section>
      } @else {
        <section class="max-w-3xl mx-auto px-page-margin py-section-md text-center flex flex-col items-center gap-gutter-md">
          <mat-icon class="text-display-sm text-on-surface-variant" aria-hidden="true">menu_book</mat-icon>
          <h1 class="font-headline text-headline-md text-on-surface">Recipe Not Found</h1>
          <p class="font-body text-body-md text-on-surface-variant">
            We couldn’t find that recipe code. Browse all 100 measured single-serving ZoeBrew recipes.
          </p>
          <a
            routerLink="/signature-creations/recipes"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">menu_book</mat-icon>
            <span>Browse 100 Recipes</span>
          </a>
        </section>
      }
    </div>
  `,
})
export class RecipeDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly collectionNotes = COLLECTION_NOTES;

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly recipe = computed<SignatureRecipe | undefined>(() => {
    const code = this.paramMap().get('code');
    if (!code) {
      return undefined;
    }
    return SIGNATURE_RECIPES.find((r) => r.code === code || r.id === code);
  });

  readonly category = computed(() => {
    const current = this.recipe();
    return current ? getRecipeCategoryById(current.categoryId) : undefined;
  });

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const current = this.recipe();
    if (!current) {
      return [
        {label: 'Home', path: '/'},
        {label: 'Signature Creations', path: '/signature-creations'},
        {label: '100 Recipes', path: '/signature-creations/recipes'},
      ];
    }
    return [
      {label: 'Home', path: '/'},
      {label: 'Signature Creations', path: '/signature-creations'},
      {label: '100 Recipes', path: '/signature-creations/recipes'},
      {
        label: current.categoryLabel,
        path: '/signature-creations/recipes',
        queryParams: {category: current.categoryId},
      },
      {label: `${current.code} ${current.name}`},
    ];
  });

  readonly previousRecipe = computed(() => {
    const current = this.recipe();
    return current ? getAdjacentRecipe(SIGNATURE_RECIPES, current.id, 'prev') : undefined;
  });

  readonly nextRecipe = computed(() => {
    const current = this.recipe();
    return current ? getAdjacentRecipe(SIGNATURE_RECIPES, current.id, 'next') : undefined;
  });

  constructor() {
    effect(() => {
      const current = this.recipe();
      if (current) {
        this.titleService.setTitle(
          `${current.code} ${current.name} — 100 Signature Recipes | ZoeBrew`,
        );
      }
    });
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
