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
import {RecipeSpecimenArt} from './recipe-specimen-art';
import {ACCENT_TEXT_CLASS} from '../data/zoebrew-data';
import {
  COLLECTION_NOTES,
  SignatureRecipe,
  getRecipeCategoryById,
} from '../data/signature-recipes-data';
import {formatStepNumber} from '../data/drink-detail-utils';

@Component({
  selector: 'app-recipe-detail-modal',
  imports: [MatIconModule, EditorialImage, RecipeSpecimenArt],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closed.emit()',
  },
  template: `
    <div
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'recipe-detail-title-' + recipe().id"
    >
      <button
        type="button"
        tabindex="-1"
        aria-label="Close recipe details"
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
            <span class="font-label text-label-sm font-semibold text-primary tabular-nums">
              {{ recipe().code }}
            </span>
            <span aria-hidden="true" class="text-outline">·</span>
            <span
              class="font-label text-label-sm uppercase truncate"
              [class]="accentClass[recipe().accentTone]"
            >
              {{ recipe().categoryLabel }}
            </span>
            <span aria-hidden="true" class="text-outline hidden sm:inline">·</span>
            <span class="font-label text-label-sm text-on-surface-variant hidden sm:inline">
              Single-Serving Recipe
            </span>
          </div>
          <button
            type="button"
            (click)="closed.emit()"
            aria-label="Close recipe details"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors shrink-0"
          >
            <mat-icon class="text-title-md" aria-hidden="true">close</mat-icon>
          </button>
        </div>

        <!-- Scrollable Recipe Content -->
        <div
          #scrollContainer
          class="overflow-y-auto flex-1 px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
        >
          <!-- Editorial Hero Split -->
          <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            <div class="md:col-span-5 aspect-[4/3] w-full rounded-xl bg-surface-container overflow-hidden">
              @if (recipe().imageUrl; as imgUrl) {
                <app-editorial-image
                  [src]="imgUrl"
                  [alt]="recipe().imageAlt"
                  loading="eager"
                />
              } @else {
                <app-recipe-specimen-art [recipe]="recipe()" />
              }
            </div>

            <div class="md:col-span-7 flex flex-col gap-gutter-sm">
              <h2
                [id]="'recipe-detail-title-' + recipe().id"
                class="font-headline text-headline-sm sm:text-headline-md text-on-surface text-balance"
              >
                {{ recipe().name }}
              </h2>

              <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                {{ recipe().inspiration }}
              </p>

              <!-- Core Serving & Nutrition Summary Strip -->
              <div
                class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-sm text-on-surface-variant pt-gutter-xs"
              >
                <span class="inline-flex items-center gap-1 text-on-surface font-medium">
                  <mat-icon class="text-body-md text-primary" aria-hidden="true">straighten</mat-icon>
                  <span>Yield: {{ recipe().yield }}</span>
                </span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span class="text-primary tabular-nums">
                  Est. {{ recipe().nutrition.calories }} kcal
                </span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span class="tabular-nums">
                  {{ recipe().nutrition.caffeine ? 'Caffeine ' + recipe().nutrition.caffeine : 'Caffeine-Free' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Estimated Nutrition Strip -->
          <div class="grid grid-cols-3 sm:grid-cols-6 gap-gutter-sm py-gutter-md border-y border-outline-variant">
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Calories</span>
              <span class="font-headline text-title-md text-primary tabular-nums">
                {{ recipe().nutrition.calories }} kcal
              </span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Protein</span>
              <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                {{ recipe().nutrition.protein }}
              </span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Carbs</span>
              <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                {{ recipe().nutrition.carbs }}
              </span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Sugars</span>
              <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                {{ recipe().nutrition.sugars }}
              </span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Fat</span>
              <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                {{ recipe().nutrition.fat }}
              </span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="font-label text-label-sm text-on-surface-variant uppercase">Caffeine</span>
              <span class="font-body text-body-sm font-semibold text-on-surface tabular-nums">
                {{ recipe().nutrition.caffeine ?? '0 mg' }}
              </span>
            </div>
          </div>

          <!-- Measured Ingredients -->
          <section class="flex flex-col gap-gutter-sm">
            <div class="flex items-baseline justify-between gap-gutter-md">
              <div class="inline-flex items-center gap-gutter-xs text-primary">
                <mat-icon class="text-title-md" aria-hidden="true">checklist</mat-icon>
                <h3 class="font-headline text-title-lg text-on-surface">Measured Ingredients</h3>
              </div>
              <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                {{ recipe().ingredients.length }} items · {{ recipe().yield }}
              </span>
            </div>

            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg border-t border-outline-variant/60">
              @for (ingredient of recipe().ingredients; track $index) {
                <li class="py-2.5 flex items-start gap-gutter-sm border-b border-outline-variant/60">
                  <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                    check_circle_outline
                  </mat-icon>
                  <span class="font-body text-body-sm sm:text-body-md text-on-surface text-pretty">
                    {{ ingredient }}
                  </span>
                </li>
              }
            </ul>
          </section>

          <!-- Step-by-Step Method -->
          <section class="flex flex-col gap-gutter-sm">
            <div class="inline-flex items-center gap-gutter-xs text-primary">
              <mat-icon class="text-title-md" aria-hidden="true">menu_book</mat-icon>
              <h3 class="font-headline text-title-lg text-on-surface">Preparation Method</h3>
            </div>

            <ol class="flex flex-col gap-gutter-md">
              @for (step of recipe().methodSteps; track $index; let idx = $index) {
                <li class="flex items-start gap-gutter-md">
                  <span
                    class="font-headline text-title-md text-primary tabular-nums shrink-0 pt-0.5"
                    aria-hidden="true"
                  >
                    {{ formatStep(idx) }}
                  </span>
                  <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty pb-gutter-sm border-b border-outline-variant/50 flex-1">
                    {{ step }}
                  </p>
                </li>
              }
            </ol>
          </section>

          <!-- Pair With -->
          <section class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
            <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
              restaurant
            </mat-icon>
            <div class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-primary uppercase">Pair With</span>
              <p class="font-body text-body-sm sm:text-body-md text-on-surface text-pretty">
                {{ recipe().pairWith }}
              </p>
            </div>
          </section>

          <!-- Collapsible Category Service & Allergen Notes -->
          @if (category(); as cat) {
            <div class="rounded-xl border border-outline-variant overflow-hidden">
              <button
                type="button"
                (click)="toggleServiceNotes()"
                [attr.aria-expanded]="showServiceNotes()"
                aria-controls="recipe-service-notes-panel"
                class="w-full px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-lowest hover:bg-surface-container-low/70 flex items-center justify-between gap-gutter-md text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div class="flex items-center gap-gutter-sm min-w-0">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">info</mat-icon>
                  <div class="flex flex-col">
                    <span class="font-headline text-title-md text-on-surface">
                      Category Tradition, Service &amp; Allergen Notes
                    </span>
                    <span class="font-label text-label-sm text-on-surface-variant">
                      {{ cat.title }} guidance &amp; menu development disclaimer
                    </span>
                  </div>
                </div>
                <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
                  {{ showServiceNotes() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (showServiceNotes()) {
                <div
                  id="recipe-service-notes-panel"
                  class="px-gutter-md sm:px-gutter-lg pb-gutter-lg pt-gutter-sm bg-surface-container-lowest border-t border-outline-variant/60 flex flex-col gap-gutter-md"
                >
                  <div class="flex flex-col gap-1">
                    <span class="font-label text-label-sm text-primary uppercase">Tradition &amp; Inspiration</span>
                    <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                      {{ cat.traditionAndInspiration }}
                    </p>
                  </div>
                  <div class="flex flex-col gap-1">
                    <span class="font-label text-label-sm text-primary uppercase">ZoeBrew Service Notes</span>
                    <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                      {{ cat.serviceNotes }}
                    </p>
                  </div>
                  <p class="font-label text-label-sm text-on-surface-variant pt-gutter-xs border-t border-outline-variant/60">
                    {{ collectionNotes.nutritionNote }}
                  </p>
                </div>
              }
            </div>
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

          <span class="hidden sm:inline font-label text-label-sm text-on-surface-variant tabular-nums">
            {{ positionLabel() }}
          </span>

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
export class RecipeDetailModal {
  readonly recipe = input.required<SignatureRecipe>();
  readonly hasPrevious = input<boolean>(false);
  readonly hasNext = input<boolean>(false);
  readonly positionLabel = input<string>('');

  readonly closed = output<void>();
  readonly navigate = output<'prev' | 'next'>();

  readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');

  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly collectionNotes = COLLECTION_NOTES;
  readonly showServiceNotes = signal(false);

  readonly category = computed(() => getRecipeCategoryById(this.recipe().categoryId));

  constructor() {
    effect(() => {
      const currentId = this.recipe().id;
      if (!currentId) {
        return;
      }
      this.showServiceNotes.set(false);
      const container = this.scrollContainer()?.nativeElement;
      if (container) {
        container.scrollTop = 0;
      }
    });
  }

  toggleServiceNotes(): void {
    this.showServiceNotes.update((open) => !open);
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
