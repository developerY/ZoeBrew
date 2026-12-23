import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from './editorial-image';
import {ACCENT_TEXT_CLASS} from '../data/zoebrew-data';
import {CategoryMasterclass} from '../data/academy-data';
import {formatStepNumber} from '../data/drink-detail-utils';

type MasterclassTabId = 'craft' | 'faults' | 'coaching' | 'drills';

@Component({
  selector: 'app-masterclass-detail-modal',
  imports: [RouterLink, MatIconModule, EditorialImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closed.emit()',
  },
  template: `
    <div
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'masterclass-modal-title-' + masterclass().id"
    >
      <button
        type="button"
        tabindex="-1"
        aria-label="Close masterclass"
        (click)="closed.emit()"
        class="absolute inset-0 bg-on-surface/55 backdrop-blur-[2px] border-0 cursor-default"
      ></button>

      <div
        class="relative z-10 w-full max-w-4xl rounded-t-2xl sm:rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        <!-- Pinned Header Bar -->
        <div
          class="px-gutter-lg py-gutter-sm border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-gutter-md shrink-0"
        >
          <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs min-w-0">
            <span class="font-label text-label-sm font-semibold text-primary tabular-nums">
              Masterclass {{ masterclass().numberLabel }}
            </span>
            <span aria-hidden="true" class="text-outline">·</span>
            <span
              class="font-label text-label-sm uppercase truncate"
              [class]="accentClass[masterclass().accentTone]"
            >
              {{ masterclass().shortTitle }}
            </span>
            <span aria-hidden="true" class="text-outline hidden sm:inline">·</span>
            <span class="font-label text-label-sm text-on-surface-variant hidden sm:inline">
              ZoeBrew Beverage Craft Academy
            </span>
          </div>

          <button
            type="button"
            (click)="closed.emit()"
            aria-label="Close masterclass"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors shrink-0"
          >
            <mat-icon class="text-title-md" aria-hidden="true">close</mat-icon>
          </button>
        </div>

        <!-- Scrollable Body -->
        <div
          #scrollContainer
          class="overflow-y-auto flex-1 px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
        >
          <!-- Editorial Split Header -->
          <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            <div class="md:col-span-5 aspect-[4/3] w-full rounded-xl bg-surface-container overflow-hidden">
              <app-editorial-image
                [src]="masterclass().heroImageUrl"
                [alt]="masterclass().heroImageAlt"
                loading="eager"
              />
            </div>

            <div class="md:col-span-7 flex flex-col gap-gutter-sm">
              <h2
                [id]="'masterclass-modal-title-' + masterclass().id"
                class="font-headline text-headline-sm sm:text-headline-md text-on-surface text-balance"
              >
                {{ masterclass().title }}
              </h2>

              <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                <span class="font-label text-label-sm text-primary uppercase">The ZoeBrew Standard</span>
                <p class="font-body text-body-sm sm:text-body-md text-on-surface leading-relaxed text-pretty">
                  {{ masterclass().standard }}
                </p>
              </div>

              <ul class="flex flex-col gap-1.5 pt-gutter-xs">
                @for (point of masterclass().keyHighlights; track $index) {
                  <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      check_circle_outline
                    </mat-icon>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <!-- Secondary Craft Photo Strip -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            @for (photo of masterclass().galleryImages; track photo.url) {
              <figure class="flex flex-col gap-1.5">
                <div class="aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface-container">
                  <app-editorial-image [src]="photo.url" [alt]="photo.alt" loading="lazy" />
                </div>
                <figcaption class="font-label text-label-sm text-on-surface-variant leading-snug">
                  {{ photo.caption }}
                </figcaption>
              </figure>
            }
          </div>

          <!-- Modal Study Tabs -->
          <div
            role="tablist"
            aria-label="Masterclass study sections"
            class="flex flex-wrap items-center gap-2 pt-gutter-xs border-t border-outline-variant"
          >
            @for (tab of tabs; track tab.id) {
              @let isSelected = activeTab() === tab.id;
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="isSelected"
                (click)="selectTab(tab.id)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class.bg-primary]="isSelected"
                [class.text-on-primary]="isSelected"
                [class.border-primary]="isSelected"
                [class.bg-surface]="!isSelected"
                [class.text-on-surface-variant]="!isSelected"
                [class.border-outline-variant]="!isSelected"
                [class.hover:bg-surface-container-low]="!isSelected"
              >
                <mat-icon class="text-body-md" aria-hidden="true">{{ tab.icon }}</mat-icon>
                <span>{{ tab.label }}</span>
              </button>
            }
          </div>

          <!-- Active Study Panel -->
          @switch (activeTab()) {
            @case ('craft') {
              <div class="flex flex-col gap-gutter-lg">
                @for (section of masterclass().sections; track section.heading) {
                  <section class="flex flex-col gap-gutter-sm pb-gutter-md border-b border-outline-variant/60 last:border-b-0">
                    <h3 class="font-headline text-title-lg text-on-surface">
                      {{ section.heading }}
                    </h3>
                    @if (section.summary) {
                      <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                        {{ section.summary }}
                      </p>
                    }
                    @if (section.ordered) {
                      <ol class="flex flex-col gap-gutter-sm pt-1">
                        @for (item of section.bullets; track $index; let idx = $index) {
                          <li class="flex items-start gap-gutter-sm">
                            <span
                              class="font-headline text-title-sm text-primary tabular-nums shrink-0 pt-0.5"
                              aria-hidden="true"
                            >
                              {{ formatStep(idx) }}
                            </span>
                            <p class="font-body text-body-sm sm:text-body-md text-on-surface leading-relaxed text-pretty">
                              {{ item }}
                            </p>
                          </li>
                        }
                      </ol>
                    } @else {
                      <ul class="flex flex-col gap-2 pt-1">
                        @for (item of section.bullets; track $index) {
                          <li class="flex items-start gap-gutter-sm">
                            <mat-icon class="text-body-md text-primary shrink-0 mt-1" aria-hidden="true">
                              arrow_right_alt
                            </mat-icon>
                            <p class="font-body text-body-sm sm:text-body-md text-on-surface leading-relaxed text-pretty">
                              {{ item }}
                            </p>
                          </li>
                        }
                      </ul>
                    }
                  </section>
                }
              </div>
            }

            @case ('faults') {
              <div class="flex flex-col gap-gutter-lg">
                <section class="flex flex-col gap-gutter-sm">
                  <div class="inline-flex items-center gap-gutter-xs text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">build</mat-icon>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      Common Faults &amp; First Diagnostic Checks
                    </h3>
                  </div>

                  <div class="rounded-xl border border-outline-variant overflow-hidden">
                    <div class="overflow-x-auto">
                      <table class="w-full text-left border-collapse">
                        <thead>
                          <tr class="bg-surface-container-low border-b border-outline-variant">
                            <th class="px-4 py-3 font-label text-label-sm text-on-surface uppercase">Fault</th>
                            <th class="px-4 py-3 font-label text-label-sm text-on-surface uppercase">Likely Cause</th>
                            <th class="px-4 py-3 font-label text-label-sm text-on-surface uppercase">Correction / First Check</th>
                          </tr>
                        </thead>
                        <tbody>
                          @for (row of masterclass().faults; track row.fault) {
                            <tr class="border-b border-outline-variant/60 last:border-b-0 align-top">
                              <td class="px-4 py-3 font-body text-body-sm font-semibold text-on-surface">
                                {{ row.fault }}
                              </td>
                              <td class="px-4 py-3 font-body text-body-sm text-on-surface-variant">
                                {{ row.cause }}
                              </td>
                              <td class="px-4 py-3 font-body text-body-sm text-on-surface">
                                {{ row.correction }}
                              </td>
                            </tr>
                          }
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>

                <section class="flex flex-col gap-gutter-sm">
                  <div class="inline-flex items-center gap-gutter-xs text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">restaurant</mat-icon>
                    <h3 class="font-headline text-title-lg text-on-surface">Pairing Principles</h3>
                  </div>

                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    @for (pairing of masterclass().pairings; track $index) {
                      <li class="rounded-xl bg-surface-container-low border border-outline-variant/80 p-gutter-md flex items-start gap-gutter-sm">
                        <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                          local_dining
                        </mat-icon>
                        <span class="font-body text-body-sm text-on-surface leading-relaxed text-pretty">
                          {{ pairing }}
                        </span>
                      </li>
                    }
                  </ul>
                </section>
              </div>
            }

            @case ('coaching') {
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <div>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      10-Recipe Coaching Map
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant">
                      Select any signature recipe below to open its full gram-ready prototype card.
                    </p>
                  </div>
                  <a
                    routerLink="/signature-creations/recipes"
                    [queryParams]="{ category: masterclass().id }"
                    class="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Browse Category Recipes</span>
                    <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                  </a>
                </div>

                <div class="flex flex-col divide-y divide-outline-variant/60 border-y border-outline-variant/60">
                  @for (row of masterclass().recipeCoachingMap; track row.code) {
                    <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                      <div class="flex flex-col gap-0.5 min-w-0">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span class="font-label text-label-sm font-semibold text-primary tabular-nums">
                            {{ row.code }}
                          </span>
                          <span class="font-headline text-title-sm text-on-surface">
                            {{ row.name }}
                          </span>
                          <span aria-hidden="true" class="text-outline">·</span>
                          <span class="font-label text-label-sm text-on-surface-variant">
                            {{ row.focus }}
                          </span>
                        </div>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ row.whatToPerfect }}
                        </p>
                      </div>

                      <a
                        routerLink="/signature-creations/recipes"
                        [queryParams]="{ recipe: row.code }"
                        class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-outline-variant bg-surface text-primary hover:bg-surface-container-low font-label text-label-sm whitespace-nowrap shrink-0 w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                      >
                        <span>Open Recipe</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">open_in_new</mat-icon>
                      </a>
                    </div>
                  }
                </div>
              </div>
            }

            @case ('drills') {
              <div class="flex flex-col gap-gutter-lg">
                <section class="flex flex-col gap-gutter-sm">
                  <div class="inline-flex items-center gap-gutter-xs text-primary">
                    <mat-icon class="text-title-md" aria-hidden="true">fitness_center</mat-icon>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      Hands-On Practice Drills
                    </h3>
                  </div>

                  <ol class="flex flex-col gap-gutter-sm">
                    @for (drill of masterclass().practiceDrills; track $index; let idx = $index) {
                      <li class="rounded-xl bg-surface-container-low border border-outline-variant/80 p-gutter-md flex items-start gap-gutter-sm">
                        <span class="font-headline text-title-md text-primary tabular-nums shrink-0">
                          {{ formatStep(idx) }}
                        </span>
                        <p class="font-body text-body-sm sm:text-body-md text-on-surface leading-relaxed text-pretty">
                          {{ drill }}
                        </p>
                      </li>
                    }
                  </ol>
                </section>

                <section class="rounded-xl bg-primary text-on-primary p-gutter-lg flex items-start gap-gutter-md">
                  <mat-icon class="text-headline-sm shrink-0 mt-0.5" aria-hidden="true">
                    workspace_premium
                  </mat-icon>
                  <div class="flex flex-col gap-1">
                    <span class="font-label text-label-sm uppercase opacity-90">
                      Masterclass Pass Standard
                    </span>
                    <p class="font-body text-body-sm sm:text-body-md leading-relaxed text-pretty">
                      {{ masterclass().passStandard }}
                    </p>
                  </div>
                </section>
              </div>
            }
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
            Masterclass {{ masterclass().number }} of 10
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
export class MasterclassDetailModal {
  readonly masterclass = input.required<CategoryMasterclass>();
  readonly hasPrevious = input<boolean>(false);
  readonly hasNext = input<boolean>(false);

  readonly closed = output<void>();
  readonly navigate = output<'prev' | 'next'>();

  readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');

  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly activeTab = signal<MasterclassTabId>('craft');

  readonly tabs: readonly {id: MasterclassTabId; label: string; icon: string}[] = [
    {id: 'craft', label: 'Craft & Technique', icon: 'school'},
    {id: 'faults', label: 'Troubleshooting & Pairings', icon: 'build'},
    {id: 'coaching', label: '10-Recipe Coaching Map', icon: 'menu_book'},
    {id: 'drills', label: 'Drills & Pass Standard', icon: 'workspace_premium'},
  ];

  constructor() {
    effect(() => {
      const id = this.masterclass().id;
      if (!id) {
        return;
      }
      this.activeTab.set('craft');
      const el = this.scrollContainer()?.nativeElement;
      if (el) {
        el.scrollTop = 0;
      }
    });
  }

  selectTab(tab: MasterclassTabId): void {
    this.activeTab.set(tab);
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
