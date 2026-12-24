import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {SignatureSubnav} from '../../shared/signature-subnav';
import {RecipeDetailModal} from '../../shared/recipe-detail-modal';
import {RecipeSpecimenArt} from '../../shared/recipe-specimen-art';
import {ACCENT_TEXT_CLASS} from '../../data/zoebrew-data';
import {
  COLLECTION_NOTES,
  HISTORICAL_REFERENCES,
  LAUNCH_CHECKLIST,
  RECIPE_CATEGORIES,
  RecipeCategoryId,
  SIGNATURE_RECIPES,
  SignatureRecipe,
  filterSignatureRecipes,
  getAdjacentRecipe,
  groupRecipesByCategory,
} from '../../data/signature-recipes-data';
import {formatStepNumber} from '../../data/drink-detail-utils';

@Component({
  selector: 'app-signature-recipes',
  imports: [ReactiveFormsModule, MatIconModule, EditorialImage, SignatureSubnav, RecipeDetailModal, RecipeSpecimenArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Editorial Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
        <div class="flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-gutter-md">
            <app-signature-subnav />
            <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
              10 Categories · 100 Original Recipes · 100% Non-Alcoholic
            </span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div class="lg:col-span-8 flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-secondary uppercase">
                Brewing Life · Signature Recipe Collection
              </span>
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                100 Signature Recipes.
              </h1>
              <p class="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Crafted for our beloved ZoeBrew community—measured single-serving prototypes across
                creative coffee, kombucha, boba tea, ceremonial matcha, smoothies, botanicals,
                refreshers, zero-proof mocktails, seasonal specials, and artisan pastries.
              </p>
            </div>

            <div class="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                (click)="toggleGuide()"
                [attr.aria-expanded]="guideOpen()"
                aria-controls="collection-guide-panel"
                class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              >
                <mat-icon class="text-body-md text-primary" aria-hidden="true">menu_book</mat-icon>
                <span class="font-label text-label-md">
                  {{ guideOpen() ? 'Hide Collection Notes' : 'How to Use & Safety Notes' }}
                </span>
                <mat-icon class="text-body-md text-on-surface-variant" aria-hidden="true">
                  {{ guideOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
            </div>
          </div>

          <!-- Collapsible How to Use / Nutrition / Food Safety Panel -->
          @if (guideOpen()) {
            <div
              id="collection-guide-panel"
              class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
            >
              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-primary uppercase">How to Use This Collection</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                    {{ notes.howToUseOverview }}
                  </p>
                </div>
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-primary uppercase">Nutrition &amp; Allergen Note</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                    {{ notes.nutritionNote }}
                  </p>
                </div>
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-primary uppercase">Commercialization &amp; Food Safety</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                    {{ notes.foodSafetyNote }}
                  </p>
                </div>
              </div>

              <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                <span class="font-label text-label-sm text-on-surface uppercase">Recipe Conventions</span>
                <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-lg gap-y-2">
                  @for (convention of notes.conventions; track $index) {
                    <li class="flex items-start gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        check_small
                      </mat-icon>
                      <span>{{ convention }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          }
        </div>

        <!-- Search & Filter Controls -->
        <div class="mt-gutter-lg pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div class="relative flex-1 max-w-xl">
              <label for="recipe-search-input" class="sr-only">
                Search recipes by name, code, ingredient, or pairing
              </label>
              <mat-icon
                class="text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </mat-icon>
              <input
                id="recipe-search-input"
                type="search"
                [formControl]="searchControl"
                placeholder="Search drinks, ingredients, or code (e.g. matcha, yuzu, 04.02)"
                class="w-full pl-11 pr-10 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary transition-colors"
              />
              @if (searchQuery().length > 0) {
                <button
                  type="button"
                  (click)="clearSearch()"
                  aria-label="Clear search query"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <mat-icon class="text-body-md" aria-hidden="true">close</mat-icon>
                </button>
              }
            </div>

            <div class="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                (click)="toggleCaffeineFree()"
                [attr.aria-pressed]="caffeineFreeOnly()"
                class="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full border whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class.bg-primary]="caffeineFreeOnly()"
                [class.text-on-primary]="caffeineFreeOnly()"
                [class.border-primary]="caffeineFreeOnly()"
                [class.bg-surface-container-lowest]="!caffeineFreeOnly()"
                [class.text-on-surface]="!caffeineFreeOnly()"
                [class.border-outline-variant]="!caffeineFreeOnly()"
                [class.hover:bg-surface-container-low]="!caffeineFreeOnly()"
              >
                <mat-icon class="text-body-md" aria-hidden="true">spa</mat-icon>
                <span class="font-label text-label-sm">Caffeine-Free Only</span>
              </button>

              @if (hasActiveFilters()) {
                <button
                  type="button"
                  (click)="resetFilters()"
                  class="font-label text-label-sm text-primary hover:text-secondary underline underline-offset-4 transition-colors px-1"
                >
                  Reset all
                </button>
              }
            </div>
          </div>

          <!-- Category Filter Chips -->
          <div
            class="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter recipes by category"
          >
            <button
              type="button"
              (click)="selectCategory('all')"
              [attr.aria-pressed]="selectedCategory() === 'all'"
              class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              [class.bg-primary]="selectedCategory() === 'all'"
              [class.text-on-primary]="selectedCategory() === 'all'"
              [class.border-primary]="selectedCategory() === 'all'"
              [class.bg-surface-container-lowest]="selectedCategory() !== 'all'"
              [class.text-on-surface]="selectedCategory() !== 'all'"
              [class.border-outline-variant]="selectedCategory() !== 'all'"
              [class.hover:bg-surface-container-low]="selectedCategory() !== 'all'"
            >
              <span class="font-label text-label-sm">All Categories</span>
              <span class="font-label text-label-sm opacity-80 tabular-nums">100</span>
            </button>

            @for (cat of categories; track cat.id) {
              <button
                type="button"
                (click)="selectCategory(cat.id)"
                [attr.aria-pressed]="selectedCategory() === cat.id"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class.bg-primary]="selectedCategory() === cat.id"
                [class.text-on-primary]="selectedCategory() === cat.id"
                [class.border-primary]="selectedCategory() === cat.id"
                [class.bg-surface-container-lowest]="selectedCategory() !== cat.id"
                [class.text-on-surface]="selectedCategory() !== cat.id"
                [class.border-outline-variant]="selectedCategory() !== cat.id"
                [class.hover:bg-surface-container-low]="selectedCategory() !== cat.id"
              >
                <span class="font-label text-label-sm opacity-75 tabular-nums">{{ cat.numberLabel }}</span>
                <span class="font-label text-label-sm">{{ cat.shortLabel }}</span>
              </button>
            }
          </div>
        </div>
      </section>

      <!-- Results Count & Grouped Recipe Grid -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg flex flex-col gap-gutter-xl">
        <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
          <p class="font-label text-label-sm text-on-surface-variant tabular-nums" data-testid="recipe-count">
            Showing {{ filteredRecipes().length }} of {{ totalRecipes }}
            {{ filteredRecipes().length === 1 ? 'recipe' : 'recipes' }}
            @if (groupedCategories().length > 0) {
              across {{ groupedCategories().length }}
              {{ groupedCategories().length === 1 ? 'category' : 'categories' }}
            }
          </p>
          <span class="font-label text-label-sm text-on-surface-variant">
            Select any card for measured ingredients, method &amp; pairings
          </span>
        </div>

        @if (groupedCategories().length === 0) {
          <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <mat-icon class="text-display-sm text-on-surface-variant" aria-hidden="true">search_off</mat-icon>
            <div class="flex flex-col gap-1 max-w-md">
              <h2 class="font-headline text-title-lg text-on-surface">No matching recipes found</h2>
              <p class="font-body text-body-sm text-on-surface-variant">
                Try another ingredient or keyword, or reset your category and caffeine filters to browse all 100 ZoeBrew recipes.
              </p>
            </div>
            <button
              type="button"
              (click)="resetFilters()"
              class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors"
            >
              <mat-icon class="text-body-md" aria-hidden="true">refresh</mat-icon>
              <span class="font-label text-label-md">Show All 100 Recipes</span>
            </button>
          </div>
        } @else {
          <div class="flex flex-col gap-section-sm">
            @for (group of groupedCategories(); track group.category.id) {
              <div class="flex flex-col gap-gutter-lg" [id]="'category-' + group.category.id">
                <!-- Category Editorial Header -->
                <div class="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                  <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
                    <div class="flex flex-col gap-1">
                      <span
                        class="font-label text-label-sm uppercase tabular-nums"
                        [class]="accentClass[group.category.accentTone]"
                      >
                        Category {{ group.category.numberLabel }} · {{ group.recipes.length }}
                        {{ group.recipes.length === 1 ? 'Recipe' : 'Recipes' }}
                      </span>
                      <div class="flex flex-wrap items-baseline gap-x-gutter-md gap-y-1">
                        <h2 class="font-headline text-headline-md md:text-display-sm text-on-surface text-balance">
                          {{ group.category.title }}
                        </h2>
                        <p class="font-headline italic text-title-sm sm:text-title-md text-on-surface-variant">
                          {{ group.category.tagline }}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      (click)="toggleCategoryNotes(group.category.id)"
                      [attr.aria-expanded]="isCategoryNotesOpen(group.category.id)"
                      [attr.aria-controls]="'notes-' + group.category.id"
                      class="inline-flex items-center gap-1.5 self-start md:self-auto px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors shrink-0"
                    >
                      <mat-icon class="text-body-md text-primary" aria-hidden="true">auto_stories</mat-icon>
                      <span class="font-label text-label-sm">
                        {{ isCategoryNotesOpen(group.category.id) ? 'Hide Tradition & Service Notes' : 'Tradition & Service Notes' }}
                      </span>
                      <mat-icon class="text-body-md" aria-hidden="true">
                        {{ isCategoryNotesOpen(group.category.id) ? 'expand_less' : 'expand_more' }}
                      </mat-icon>
                    </button>
                  </div>

                  <!-- Category Tradition & Service Notes Callout (auto-open when filtered to single category) -->
                  @if (isCategoryNotesOpen(group.category.id)) {
                    <div
                      [id]="'notes-' + group.category.id"
                      class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md rounded-xl bg-surface-container-low/70 border border-outline-variant p-gutter-md sm:p-gutter-lg"
                    >
                      <div class="flex flex-col gap-1">
                        <span class="font-label text-label-sm text-primary uppercase">
                          Tradition &amp; Inspiration
                        </span>
                        <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                          {{ group.category.traditionAndInspiration }}
                        </p>
                      </div>
                      <div class="flex flex-col gap-1 lg:border-l lg:border-outline-variant lg:pl-gutter-lg">
                        <span class="font-label text-label-sm text-secondary uppercase">
                          ZoeBrew Service Notes
                        </span>
                        <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                          {{ group.category.serviceNotes }}
                        </p>
                      </div>
                    </div>
                  }
                </div>

                <!-- Featured Studio Photography Builds (Unique Photos Only — Zero Reuse) -->
                @let photoRecipes = getPhotoRecipes(group.recipes);
                @let plateRecipes = getPlateRecipes(group.recipes);

                @if (photoRecipes.length > 0) {
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                    @for (recipe of photoRecipes; track recipe.id) {
                      <button
                        type="button"
                        (click)="openRecipe(recipe)"
                        class="group h-full w-full text-left flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                      >
                        <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                          @if (recipe.imageUrl) {
                            <app-editorial-image
                              [src]="recipe.imageUrl"
                              [alt]="recipe.imageAlt"
                              imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                            />
                          }
                        </div>

                        <div class="flex flex-col justify-between gap-gutter-md p-gutter-lg flex-1 w-full">
                          <div class="flex flex-col gap-gutter-xs">
                            <div class="flex items-center justify-between gap-gutter-sm">
                              <span
                                class="font-label text-label-sm uppercase"
                                [class]="accentClass[recipe.accentTone]"
                              >
                                {{ recipe.categoryLabel }}
                              </span>
                              <span class="font-label text-label-sm font-semibold text-on-surface-variant tabular-nums">
                                {{ recipe.code }}
                              </span>
                            </div>

                            <h3 class="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors">
                              {{ recipe.name }}
                            </h3>

                            <p class="font-body text-body-sm text-on-surface-variant text-pretty line-clamp-2">
                              {{ recipe.inspiration }}
                            </p>
                          </div>

                          <div class="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                            <span class="font-label text-label-sm text-on-surface-variant truncate">
                              {{ recipe.yield }}
                            </span>
                            <span class="font-label text-label-sm text-primary tabular-nums shrink-0">
                              {{ recipe.nutrition.calories }} kcal
                              @if (recipe.nutrition.caffeine) {
                                · {{ recipe.nutrition.caffeine }}
                              }
                            </span>
                          </div>
                        </div>
                      </button>
                    }
                  </div>
                }

                <!-- Bespoke Botanical Specimen Formula Plates (Unique Illustration Per Recipe) -->
                @if (plateRecipes.length > 0) {
                  <div class="flex flex-col gap-gutter-md">
                    @if (photoRecipes.length > 0) {
                      <div class="flex items-center gap-gutter-sm pt-2">
                        <span class="font-label text-label-sm uppercase text-on-surface-variant tracking-wider">
                          House Formula Specimen Plates · {{ plateRecipes.length }}
                          {{ plateRecipes.length === 1 ? 'Additional Recipe' : 'Additional Recipes' }}
                        </span>
                        <div class="h-px flex-1 bg-outline-variant/60"></div>
                      </div>
                    }

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                      @for (recipe of plateRecipes; track recipe.id) {
                        <button
                          type="button"
                          (click)="openRecipe(recipe)"
                          class="group h-full w-full text-left flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                        >
                          <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                            <app-recipe-specimen-art [recipe]="recipe" />
                          </div>

                          <div class="flex flex-col justify-between gap-gutter-md p-gutter-lg flex-1 w-full">
                            <div class="flex flex-col gap-gutter-xs">
                              <div class="flex items-center justify-between gap-gutter-sm">
                                <span
                                  class="font-label text-label-sm uppercase"
                                  [class]="accentClass[recipe.accentTone]"
                                >
                                  {{ recipe.categoryLabel }}
                                </span>
                                <span class="font-label text-label-sm font-semibold text-on-surface-variant tabular-nums">
                                  {{ recipe.code }}
                                </span>
                              </div>

                              <h3 class="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors">
                                {{ recipe.name }}
                              </h3>

                              <p class="font-body text-body-sm text-on-surface-variant text-pretty line-clamp-2">
                                {{ recipe.inspiration }}
                              </p>
                            </div>

                            <div class="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                              <span class="font-label text-label-sm text-on-surface-variant truncate">
                                {{ recipe.yield }}
                              </span>
                              <span class="font-label text-label-sm text-primary tabular-nums shrink-0">
                                {{ recipe.nutrition.calories }} kcal
                                @if (recipe.nutrition.caffeine) {
                                  · {{ recipe.nutrition.caffeine }}
                                }
                              </span>
                            </div>
                          </div>
                        </button>
                      }
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }
      </section>

      <!-- Reference Notes & Launch Checklist Accordions -->
      <section class="bg-surface-container-low border-t border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-1 max-w-prose">
            <span class="font-label text-label-sm text-secondary uppercase">Culinary Research &amp; Readiness</span>
            <h2 class="font-headline text-headline-sm text-on-surface">
              Historical Sources &amp; Launch Checklist
            </h2>
          </div>

          <div class="rounded-xl border border-outline-variant bg-surface-container-lowest divide-y divide-outline-variant overflow-hidden">
            <!-- Historical & Culinary Reference Notes -->
            <div>
              <button
                type="button"
                (click)="toggleReferences()"
                [attr.aria-expanded]="referencesOpen()"
                aria-controls="historical-references-panel"
                class="w-full px-gutter-lg py-gutter-md hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div class="flex items-center gap-gutter-sm">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">auto_stories</mat-icon>
                  <div class="flex flex-col">
                    <span class="font-headline text-title-md text-on-surface">
                      Historical &amp; Culinary Reference Notes
                    </span>
                    <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {{ references.length }} verified sources supporting category-level history
                    </span>
                  </div>
                </div>
                <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                  {{ referencesOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (referencesOpen()) {
                <div
                  id="historical-references-panel"
                  class="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-gutter-md"
                >
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty max-w-prose">
                    {{ notes.historicalIntro }}
                  </p>
                  <ul class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    @for (ref of references; track ref.url) {
                      <li class="rounded-lg border border-outline-variant/70 bg-surface-container-low/40 p-gutter-md flex flex-col gap-1">
                        <span class="font-label text-label-sm text-primary uppercase">
                          {{ ref.source }}
                        </span>
                        <a
                          [href]="ref.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="font-headline text-title-sm text-on-surface hover:text-primary underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-colors"
                        >
                          {{ ref.title }}
                        </a>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ ref.description }}
                        </p>
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>

            <!-- Development Checklist Before Launch -->
            <div>
              <button
                type="button"
                (click)="toggleChecklist()"
                [attr.aria-expanded]="checklistOpen()"
                aria-controls="launch-checklist-panel"
                class="w-full px-gutter-lg py-gutter-md hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div class="flex items-center gap-gutter-sm">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">fact_check</mat-icon>
                  <div class="flex flex-col">
                    <span class="font-headline text-title-md text-on-surface">
                      Development Checklist Before Launch
                    </span>
                    <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {{ checklist.length }} quality, automation &amp; food-safety milestones
                    </span>
                  </div>
                </div>
                <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                  {{ checklistOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (checklistOpen()) {
                <div
                  id="launch-checklist-panel"
                  class="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/60"
                >
                  <ol class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-3">
                    @for (item of checklist; track $index; let idx = $index) {
                      <li class="flex items-start gap-gutter-sm">
                        <span class="font-headline text-title-sm text-primary tabular-nums shrink-0">
                          {{ formatStep(idx) }}
                        </span>
                        <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ item }}
                        </span>
                      </li>
                    }
                  </ol>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Recipe Detail Modal -->
      @if (activeRecipe(); as recipe) {
        <app-recipe-detail-modal
          [recipe]="recipe"
          [hasPrevious]="hasPrevious()"
          [hasNext]="hasNext()"
          [positionLabel]="activePositionLabel()"
          (closed)="closeRecipe()"
          (navigate)="navigateActiveRecipe($event)"
        />
      }
    </div>
  `,
})
export class SignatureRecipes {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly categories = RECIPE_CATEGORIES;
  readonly totalRecipes = SIGNATURE_RECIPES.length;
  readonly notes = COLLECTION_NOTES;
  readonly references = HISTORICAL_REFERENCES;
  readonly checklist = LAUNCH_CHECKLIST;
  readonly accentClass = ACCENT_TEXT_CLASS;

  readonly searchControl = new FormControl('', {nonNullable: true});
  readonly searchQuery = toSignal(
    this.searchControl.valueChanges.pipe(startWith(this.searchControl.value)),
    {initialValue: ''},
  );

  readonly selectedCategory = signal<RecipeCategoryId>('all');
  readonly caffeineFreeOnly = signal(false);
  readonly guideOpen = signal(false);
  readonly referencesOpen = signal(false);
  readonly checklistOpen = signal(false);
  readonly expandedCategoryNotes = signal<Record<string, boolean>>({});
  readonly activeRecipe = signal<SignatureRecipe | null>(null);

  readonly filteredRecipes = computed(() =>
    filterSignatureRecipes(
      SIGNATURE_RECIPES,
      this.selectedCategory(),
      this.searchQuery(),
      this.caffeineFreeOnly(),
    ),
  );

  readonly groupedCategories = computed(() =>
    groupRecipesByCategory(this.filteredRecipes(), RECIPE_CATEGORIES),
  );

  readonly hasActiveFilters = computed(
    () =>
      this.selectedCategory() !== 'all' ||
      this.caffeineFreeOnly() ||
      this.searchQuery().trim().length > 0,
  );

  private readonly activeNavigationList = computed(() => {
    const active = this.activeRecipe();
    const filtered = this.filteredRecipes();
    if (active && filtered.some((r) => r.id === active.id)) {
      return filtered;
    }
    return SIGNATURE_RECIPES;
  });

  readonly hasPrevious = computed(() => {
    const active = this.activeRecipe();
    if (!active) {
      return false;
    }
    return Boolean(getAdjacentRecipe(this.activeNavigationList(), active.id, 'prev'));
  });

  readonly hasNext = computed(() => {
    const active = this.activeRecipe();
    if (!active) {
      return false;
    }
    return Boolean(getAdjacentRecipe(this.activeNavigationList(), active.id, 'next'));
  });

  readonly activePositionLabel = computed(() => {
    const active = this.activeRecipe();
    if (!active) {
      return '';
    }
    const list = this.activeNavigationList();
    const index = list.findIndex((r) => r.id === active.id);
    if (index === -1) {
      return '';
    }
    return `Recipe ${index + 1} of ${list.length}`;
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const catParam = params.get('category');
      const isValidCat = RECIPE_CATEGORIES.some((c) => c.id === catParam);
      this.selectedCategory.set(isValidCat ? (catParam as RecipeCategoryId) : 'all');

      const recipeParam = params.get('recipe');
      if (recipeParam) {
        const matched = SIGNATURE_RECIPES.find(
          (r) => r.id === recipeParam || r.code === recipeParam,
        );
        if (matched) {
          this.activeRecipe.set(matched);
        }
      }
    });
  }

  selectCategory(categoryId: RecipeCategoryId): void {
    this.selectedCategory.set(categoryId);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: categoryId === 'all' ? {} : {category: categoryId},
      replaceUrl: true,
    });
  }

  toggleCaffeineFree(): void {
    this.caffeineFreeOnly.update((v) => !v);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  resetFilters(): void {
    this.searchControl.setValue('');
    this.caffeineFreeOnly.set(false);
    this.selectCategory('all');
  }

  toggleGuide(): void {
    this.guideOpen.update((v) => !v);
  }

  toggleReferences(): void {
    this.referencesOpen.update((v) => !v);
  }

  toggleChecklist(): void {
    this.checklistOpen.update((v) => !v);
  }

  isCategoryNotesOpen(categoryId: string): boolean {
    const map = this.expandedCategoryNotes();
    if (categoryId in map) {
      return map[categoryId];
    }
    return this.selectedCategory() === categoryId;
  }

  toggleCategoryNotes(categoryId: string): void {
    const currentlyOpen = this.isCategoryNotesOpen(categoryId);
    this.expandedCategoryNotes.update((map) => ({
      ...map,
      [categoryId]: !currentlyOpen,
    }));
  }

  openRecipe(recipe: SignatureRecipe): void {
    this.activeRecipe.set(recipe);
  }

  closeRecipe(): void {
    this.activeRecipe.set(null);
  }

  navigateActiveRecipe(direction: 'prev' | 'next'): void {
    const current = this.activeRecipe();
    if (!current) {
      return;
    }
    const next = getAdjacentRecipe(this.activeNavigationList(), current.id, direction);
    if (next) {
      this.activeRecipe.set(next);
    }
  }

  getPhotoRecipes(recipes: readonly SignatureRecipe[]): SignatureRecipe[] {
    return recipes.filter((r) => Boolean(r.imageUrl));
  }

  getPlateRecipes(recipes: readonly SignatureRecipe[]): SignatureRecipe[] {
    return recipes.filter((r) => !r.imageUrl);
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
