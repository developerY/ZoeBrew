import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from './editorial-image';
import {ACCENT_TEXT_CLASS, MenuItem} from '../data/zoebrew-data';
import {
  DetailSectionKey,
  ExpandedSectionsState,
  areAllDetailSectionsExpanded,
  createDefaultExpandedSections,
  findPairedMenuItem,
  formatStepNumber,
  getDrinkDetail,
  setAllDetailSections,
  toggleDetailSection,
} from '../data/drink-detail-utils';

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
  selector: 'app-drink-detail-modal',
  imports: [MatIconModule, EditorialImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closed.emit()',
  },
  template: `
    <div
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'menu-detail-title-' + item().id"
    >
      <button
        type="button"
        tabindex="-1"
        aria-label="Close drink details"
        (click)="closed.emit()"
        class="absolute inset-0 bg-on-surface/55 backdrop-blur-[2px] border-0 cursor-default"
      ></button>

      <div
        class="relative z-10 w-full max-w-3xl rounded-t-2xl sm:rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        <!-- Pinned Header Bar -->
        <div
          class="px-gutter-lg py-gutter-sm border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-gutter-md shrink-0"
        >
          <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs min-w-0">
            <span
              class="font-label text-label-sm uppercase truncate"
              [class]="accentClass[item().accentTone]"
            >
              {{ item().categoryLabel }}
            </span>
            <span aria-hidden="true" class="text-outline">·</span>
            <span class="font-label text-label-sm text-on-surface-variant">
              {{ item().category === 'food' ? 'Culinary Dossier' : 'Beverage Dossier' }}
            </span>
          </div>
          <button
            type="button"
            (click)="closed.emit()"
            aria-label="Close details"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors shrink-0"
          >
            <mat-icon class="text-title-md" aria-hidden="true">close</mat-icon>
          </button>
        </div>

        <!-- Scrollable Dossier Content -->
        <div
          #scrollContainer
          class="overflow-y-auto flex-1 px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
        >
          <!-- Editorial Hero Split -->
          <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            <div class="md:col-span-5 aspect-[4/3] w-full rounded-xl bg-surface-container overflow-hidden">
              <app-editorial-image
                [src]="item().imageUrl"
                [alt]="item().imageAlt"
                loading="eager"
              />
            </div>

            <div class="md:col-span-7 flex flex-col gap-gutter-sm">
              <div class="flex items-baseline justify-between gap-gutter-md">
                <h2
                  [id]="'menu-detail-title-' + item().id"
                  class="font-headline text-headline-sm sm:text-headline-md text-on-surface text-balance"
                >
                  {{ item().name }}
                </h2>
                <span class="font-label text-title-lg font-semibold text-primary tabular-nums shrink-0">
                  \${{ formatPrice(item().price) }}
                </span>
              </div>

              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                {{ item().description }}
              </p>

              <!-- Core Serving / Dietary / Caffeine Strip -->
              <div
                class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-sm text-on-surface-variant pt-gutter-xs"
              >
                <span>{{ item().serving }}</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span [class]="item().dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'">
                  {{ item().dietary }}
                </span>
                @if (item().caffeine) {
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span>{{ item().caffeine }}</span>
                }
              </div>

              <!-- Tasting Notes -->
              @if (detail(); as d) {
                <div class="pt-gutter-sm mt-gutter-xs border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-on-surface uppercase">Tasting Notes</span>
                  <div
                    class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-body text-body-sm text-on-surface-variant"
                  >
                    @for (note of d.tastingNotes; track $index; let last = $last) {
                      <span>{{ note }}</span>
                      @if (!last) {
                        <span aria-hidden="true" class="text-outline">·</span>
                      }
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          @if (detail(); as d) {
            <!-- Craft & Service Specs Row -->
            <div
              class="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md py-gutter-md border-y border-outline-variant"
            >
              <div class="flex flex-col gap-gutter-xs">
                <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">thermostat</mat-icon>
                  <span>Serve Temp</span>
                </span>
                <span class="font-body text-body-sm font-medium text-on-surface">{{ d.servingTemp }}</span>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">schedule</mat-icon>
                  <span>Craft Time</span>
                </span>
                <span class="font-body text-body-sm font-medium text-on-surface">{{ d.prepTime }}</span>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">
                    {{ item().category === 'food' ? 'bakery_dining' : 'local_bar' }}
                  </mat-icon>
                  <span>{{ item().category === 'food' ? 'Presentation' : 'Glassware' }}</span>
                </span>
                <span class="font-body text-body-sm font-medium text-on-surface">{{ d.vessel }}</span>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant uppercase">
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">wb_sunny</mat-icon>
                  <span>Ideal Moment</span>
                </span>
                <span class="font-body text-body-sm font-medium text-on-surface">{{ d.bestTimeOfDay }}</span>
              </div>
            </div>

            <!-- Inspiration & Story -->
            <section class="flex flex-col gap-gutter-xs">
              <div class="inline-flex items-center gap-gutter-xs text-primary">
                <mat-icon class="text-title-md" aria-hidden="true">auto_stories</mat-icon>
                <h3 class="font-headline text-title-lg text-on-surface">Inspiration & Story</h3>
              </div>
              <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                {{ d.inspiration }}
              </p>
            </section>

            <!-- Sensory Profile & Best Way to Enjoy -->
            <section
              class="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pt-gutter-md border-t border-outline-variant"
            >
              <div class="md:col-span-5 flex flex-col gap-gutter-sm">
                <h3 class="font-headline text-title-md text-on-surface">Flavor & Sensory Profile</h3>
                <div class="flex flex-col gap-gutter-sm">
                  @for (bar of sensoryBars(); track bar.label) {
                    <div class="flex flex-col gap-1">
                      <div class="flex items-center justify-between font-label text-label-sm">
                        <span class="text-on-surface-variant">{{ bar.label }}</span>
                        <span class="text-on-surface tabular-nums">{{ bar.value }}/5</span>
                      </div>
                      <div
                        class="grid grid-cols-5 gap-1.5"
                        role="img"
                        [attr.aria-label]="bar.label + ' ' + bar.value + ' out of 5'"
                      >
                        @for (step of sensoryScale; track step) {
                          <span
                            class="h-1.5 rounded-full transition-colors"
                            [class]="step <= bar.value ? 'bg-primary' : 'bg-surface-container'"
                          ></span>
                        }
                      </div>
                    </div>
                  }
                </div>
              </div>

              <div class="md:col-span-7 flex flex-col gap-gutter-sm">
                <div class="inline-flex items-center gap-gutter-xs text-primary">
                  <mat-icon class="text-title-md" aria-hidden="true">
                    {{ item().category === 'food' ? 'restaurant' : 'local_cafe' }}
                  </mat-icon>
                  <h3 class="font-headline text-title-md text-on-surface">
                    {{ item().category === 'food' ? 'Best Way to Enjoy It' : 'Best Way to Drink It' }}
                  </h3>
                </div>
                <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                  {{ d.bestWayToEnjoy }}
                </p>
              </div>
            </section>

            <!-- Suggested Pairings -->
            <section class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
              <div class="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                <h3 class="font-headline text-title-md text-on-surface">Suggested Pairings</h3>
                <span class="font-label text-label-sm text-on-surface-variant">
                  Select a pairing to view its dossier
                </span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                @for (pairing of resolvedPairings(); track $index) {
                  @if (pairing.linkedItem; as linked) {
                    <button
                      type="button"
                      (click)="selectItem.emit(linked)"
                      class="group text-left rounded-xl border border-outline-variant bg-surface-container-low/60 hover:border-primary hover:bg-surface-container-low p-gutter-md flex items-start gap-gutter-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <div class="w-14 h-14 rounded-lg overflow-hidden bg-surface-container shrink-0">
                        <app-editorial-image [src]="linked.imageUrl" [alt]="linked.imageAlt" />
                      </div>
                      <div class="flex flex-col gap-1 min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-gutter-xs">
                          <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors truncate">
                            {{ pairing.name }}
                          </span>
                          <mat-icon
                            class="text-body-md text-primary shrink-0 group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </mat-icon>
                        </div>
                        <span class="font-label text-label-sm text-primary tabular-nums">
                          \${{ formatPrice(linked.price) }} · {{ linked.categoryLabel }}
                        </span>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ pairing.reason }}
                        </p>
                      </div>
                    </button>
                  } @else {
                    <div
                      class="rounded-xl border border-outline-variant bg-surface-container-low/40 p-gutter-md flex flex-col gap-1"
                    >
                      <span class="font-headline text-title-md text-on-surface">{{ pairing.name }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                        {{ pairing.reason }}
                      </p>
                    </div>
                  }
                }
              </div>
            </section>

            <!-- Collapsible Technical & Recipe Sections -->
            <section class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-md">
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div class="flex flex-col">
                  <h3 class="font-headline text-title-lg text-on-surface">
                    House Recipe, Ingredients & Nutrition
                  </h3>
                  <p class="font-body text-body-sm text-on-surface-variant">
                    Expand any section below for exact measurements, preparation steps, and nutritional breakdown.
                  </p>
                </div>
                <button
                  type="button"
                  (click)="toggleAllSections()"
                  class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors shrink-0"
                >
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">
                    {{ allExpanded() ? 'unfold_less' : 'unfold_more' }}
                  </mat-icon>
                  <span class="font-label text-label-sm">
                    {{ allExpanded() ? 'Collapse all' : 'Expand all' }}
                  </span>
                </button>
              </div>

              <div class="rounded-xl border border-outline-variant divide-y divide-outline-variant overflow-hidden">
                <!-- 1. Ingredients & Exact Amounts -->
                <div>
                  <button
                    type="button"
                    (click)="toggleSection('ingredients')"
                    [attr.aria-expanded]="expanded().ingredients"
                    aria-controls="section-ingredients"
                    class="w-full px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-lowest hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div class="flex items-center gap-gutter-sm min-w-0">
                      <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">checklist</mat-icon>
                      <div class="flex flex-col">
                        <span class="font-headline text-title-md text-on-surface">
                          Ingredients & Exact Amounts
                        </span>
                        <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {{ d.ingredients.length }} ingredients · Scaled for {{ batchScale() === 1 ? '1 serving' : '2 servings' }}
                        </span>
                      </div>
                    </div>
                    <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                      {{ expanded().ingredients ? 'expand_less' : 'expand_more' }}
                    </mat-icon>
                  </button>

                  @if (expanded().ingredients) {
                    <div
                      id="section-ingredients"
                      class="px-gutter-md sm:px-gutter-lg pb-gutter-lg pt-gutter-sm bg-surface-container-lowest flex flex-col gap-gutter-md"
                    >
                      <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <span class="font-label text-label-sm text-on-surface-variant">
                          Measured in imperial & metric units
                        </span>
                        <div
                          class="inline-flex rounded-full border border-outline-variant bg-surface p-0.5"
                          role="group"
                          aria-label="Scale recipe servings"
                        >
                          <button
                            type="button"
                            (click)="setBatchScale(1)"
                            [attr.aria-pressed]="batchScale() === 1"
                            class="px-gutter-md py-1 rounded-full font-label text-label-sm transition-colors"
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
                            class="px-gutter-md py-1 rounded-full font-label text-label-sm transition-colors"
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

                      <ul class="divide-y divide-outline-variant/60 border-t border-outline-variant/60">
                        @for (ingredient of d.ingredients; track $index) {
                          <li class="py-2.5 flex items-baseline justify-between gap-gutter-md">
                            <div class="flex flex-wrap items-baseline gap-x-gutter-sm min-w-0">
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
                  }
                </div>

                <!-- 2. Exact Step-by-Step Recipe -->
                <div>
                  <button
                    type="button"
                    (click)="toggleSection('recipe')"
                    [attr.aria-expanded]="expanded().recipe"
                    aria-controls="section-recipe"
                    class="w-full px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-lowest hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div class="flex items-center gap-gutter-sm min-w-0">
                      <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">menu_book</mat-icon>
                      <div class="flex flex-col">
                        <span class="font-headline text-title-md text-on-surface">
                          Exact Step-by-Step Recipe
                        </span>
                        <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {{ d.steps.length }} steps · {{ d.prepTime }}
                        </span>
                      </div>
                    </div>
                    <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                      {{ expanded().recipe ? 'expand_less' : 'expand_more' }}
                    </mat-icon>
                  </button>

                  @if (expanded().recipe) {
                    <div
                      id="section-recipe"
                      class="px-gutter-md sm:px-gutter-lg pb-gutter-lg pt-gutter-sm bg-surface-container-lowest flex flex-col gap-gutter-md"
                    >
                      <ol class="flex flex-col gap-gutter-md">
                        @for (step of d.steps; track $index; let idx = $index) {
                          <li class="flex items-start gap-gutter-md">
                            <span
                              class="font-headline text-title-md text-primary tabular-nums shrink-0 pt-0.5"
                              aria-hidden="true"
                            >
                              {{ formatStep(idx) }}
                            </span>
                            <div class="flex flex-col gap-1 flex-1 min-w-0 pb-gutter-sm border-b border-outline-variant/50">
                              <div class="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                                <h4 class="font-headline text-title-md text-on-surface">{{ step.title }}</h4>
                                @if (step.duration) {
                                  <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                                    {{ step.duration }}
                                  </span>
                                }
                              </div>
                              <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                                {{ step.instruction }}
                              </p>
                            </div>
                          </li>
                        }
                      </ol>

                      <!-- Barista Tip -->
                      <div
                        class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm"
                      >
                        <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                          lightbulb
                        </mat-icon>
                        <div class="flex flex-col gap-1">
                          <span class="font-label text-label-sm text-primary uppercase">
                            {{ item().category === 'food' ? 'Baker’s Note' : 'Barista’s Tip' }}
                          </span>
                          <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                            {{ d.baristaTip }}
                          </p>
                        </div>
                      </div>
                    </div>
                  }
                </div>

                <!-- 3. Nutritional Contents & Allergens -->
                <div>
                  <button
                    type="button"
                    (click)="toggleSection('nutrition')"
                    [attr.aria-expanded]="expanded().nutrition"
                    aria-controls="section-nutrition"
                    class="w-full px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-lowest hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div class="flex items-center gap-gutter-sm min-w-0">
                      <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">info</mat-icon>
                      <div class="flex flex-col">
                        <span class="font-headline text-title-md text-on-surface">
                          Nutritional Contents & Allergens
                        </span>
                        <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {{ d.nutrition.calories }} kcal · {{ d.nutrition.sugarsG }}g sugar · {{ d.nutrition.caffeineMg }}mg caffeine
                        </span>
                      </div>
                    </div>
                    <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                      {{ expanded().nutrition ? 'expand_less' : 'expand_more' }}
                    </mat-icon>
                  </button>

                  @if (expanded().nutrition) {
                    <div
                      id="section-nutrition"
                      class="px-gutter-md sm:px-gutter-lg pb-gutter-lg pt-gutter-sm bg-surface-container-lowest flex flex-col gap-gutter-md"
                    >
                      <div
                        class="rounded-xl bg-surface-container-low/70 border border-outline-variant p-gutter-md flex flex-wrap items-baseline justify-between gap-gutter-sm"
                      >
                        <div class="flex flex-col">
                          <span class="font-label text-label-sm text-on-surface-variant uppercase">
                            Serving Size
                          </span>
                          <span class="font-body text-body-md font-medium text-on-surface">
                            {{ d.nutrition.servingSize }}
                          </span>
                        </div>
                        <div class="flex flex-col sm:items-end">
                          <span class="font-label text-label-sm text-on-surface-variant uppercase">
                            Calories
                          </span>
                          <span class="font-headline text-headline-sm text-primary tabular-nums">
                            {{ d.nutrition.calories }} kcal
                          </span>
                        </div>
                      </div>

                      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl divide-y sm:divide-y-0 border-t border-outline-variant/60">
                        @for (row of nutritionRows(); track row.label) {
                          <div
                            class="py-2 flex items-baseline justify-between gap-gutter-md border-b border-outline-variant/60"
                          >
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

                      <div class="flex flex-col gap-1 pt-gutter-xs">
                        <p class="font-body text-body-sm text-on-surface">
                          <span class="font-semibold">Allergens:</span>
                          {{ d.nutrition.allergens }}
                        </p>
                        <p class="font-label text-label-sm text-on-surface-variant">
                          Nutritional figures are estimated per standard house recipe and vary with milk or sweetness modifications.
                        </p>
                      </div>
                    </div>
                  }
                </div>

                <!-- 4. Sourcing, Botanicals & Customizations -->
                <div>
                  <button
                    type="button"
                    (click)="toggleSection('sourcing')"
                    [attr.aria-expanded]="expanded().sourcing"
                    aria-controls="section-sourcing"
                    class="w-full px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-lowest hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <div class="flex items-center gap-gutter-sm min-w-0">
                      <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">spa</mat-icon>
                      <div class="flex flex-col">
                        <span class="font-headline text-title-md text-on-surface">
                          Sourcing, Botanicals & Customizations
                        </span>
                        <span class="font-label text-label-sm text-on-surface-variant">
                          Ingredient origins & {{ d.customizations.length }} house options
                        </span>
                      </div>
                    </div>
                    <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                      {{ expanded().sourcing ? 'expand_less' : 'expand_more' }}
                    </mat-icon>
                  </button>

                  @if (expanded().sourcing) {
                    <div
                      id="section-sourcing"
                      class="px-gutter-md sm:px-gutter-lg pb-gutter-lg pt-gutter-sm bg-surface-container-lowest flex flex-col gap-gutter-md"
                    >
                      <div class="flex flex-col gap-1">
                        <span class="font-label text-label-sm text-primary uppercase">Origin & Botanical Sourcing</span>
                        <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                          {{ d.sourcing }}
                        </p>
                      </div>

                      <div class="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant/60">
                        <span class="font-label text-label-sm text-primary uppercase">Make It Yours</span>
                        <ul class="flex flex-col gap-2">
                          @for (option of d.customizations; track $index) {
                            <li class="flex items-start gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                              <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                                tune
                              </mat-icon>
                              <span>{{ option }}</span>
                            </li>
                          }
                        </ul>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </section>
          }
        </div>

        <!-- Pinned Footer Bar -->
        <div
          class="px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-gutter-md shrink-0"
        >
          <div class="flex items-center gap-gutter-xs">
            <button
              type="button"
              [disabled]="!hasPrevious()"
              (click)="navigate.emit('prev')"
              class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
              <span class="font-label text-label-sm">Previous</span>
            </button>
            <button
              type="button"
              [disabled]="!hasNext()"
              (click)="navigate.emit('next')"
              class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <span class="font-label text-label-sm">Next</span>
              <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
            </button>
          </div>

          <button
            type="button"
            (click)="closed.emit()"
            class="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
          >
            <span class="font-label text-label-md">Done</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class DrinkDetailModal {
  readonly item = input.required<MenuItem>();
  readonly allItems = input.required<readonly MenuItem[]>();
  readonly hasPrevious = input<boolean>(false);
  readonly hasNext = input<boolean>(false);

  readonly closed = output<void>();
  readonly selectItem = output<MenuItem>();
  readonly navigate = output<'prev' | 'next'>();

  readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');

  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly sensoryScale = SENSORY_SCALE;

  readonly batchScale = signal<1 | 2>(1);
  readonly expanded = signal<ExpandedSectionsState>(createDefaultExpandedSections());

  readonly detail = computed(() => getDrinkDetail(this.item().id));

  readonly allExpanded = computed(() => areAllDetailSectionsExpanded(this.expanded()));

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
    const items = this.allItems();
    if (!d) {
      return [];
    }
    return d.pairings.map((pairing) => ({
      ...pairing,
      linkedItem: findPairedMenuItem(items, pairing.itemId),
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
      // Reset batch scale and scroll to top whenever the viewed drink changes
      const currentId = this.item().id;
      if (!currentId) {
        return;
      }
      this.batchScale.set(1);
      const container = this.scrollContainer()?.nativeElement;
      if (container) {
        container.scrollTop = 0;
      }
    });
  }

  toggleSection(section: DetailSectionKey): void {
    this.expanded.update((current) => toggleDetailSection(current, section));
  }

  toggleAllSections(): void {
    const shouldExpand = !this.allExpanded();
    this.expanded.set(setAllDetailSections(shouldExpand));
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
