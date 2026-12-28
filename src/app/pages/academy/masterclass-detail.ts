import {ChangeDetectionStrategy, Component, computed, effect, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ACCENT_TEXT_CLASS} from '../../data/zoebrew-data';
import {
  CATEGORY_MASTERCLASSES,
  CategoryMasterclass,
  getAdjacentMasterclass,
  getMasterclassById,
} from '../../data/academy-data';
import {formatStepNumber} from '../../data/drink-detail-utils';

@Component({
  selector: 'app-masterclass-detail',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, AcademySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      @if (masterclass(); as mc) {
        <!-- Hero, Breadcrumbs & Academy Subnav -->
        <section class="bg-surface border-b border-outline-variant">
          <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
            <app-breadcrumbs [items]="breadcrumbItems()" />
            <app-academy-subnav />

            <!-- 10-Masterclass Module Rail -->
            <nav
              aria-label="Switch Academy masterclass"
              class="flex items-center gap-2 overflow-x-auto py-1"
            >
              @for (item of allMasterclasses; track item.id) {
                @let isCurrent = item.id === mc.id;
                <a
                  [routerLink]="['/our-story/academy/masterclasses', item.id]"
                  [attr.aria-current]="isCurrent ? 'page' : null"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-label text-label-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  [class]="
                    isCurrent
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                  "
                >
                  <span class="tabular-nums opacity-80">{{ item.numberLabel }}</span>
                  <span>{{ item.shortTitle }}</span>
                </a>
              }
            </nav>

            <!-- Editorial Split Header -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pt-gutter-sm">
              <div class="lg:col-span-5 aspect-[4/3] w-full rounded-2xl bg-surface-container overflow-hidden border border-outline-variant/60 shadow-sm">
                <app-editorial-image
                  [src]="mc.heroImageUrl"
                  [alt]="mc.heroImageAlt"
                  loading="eager"
                />
              </div>

              <div class="lg:col-span-7 flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1">
                  <span class="font-label text-label-md font-semibold text-primary tabular-nums">
                    Masterclass {{ mc.numberLabel }} of 10
                  </span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span class="font-label text-label-sm uppercase" [class]="accentClass[mc.accentTone]">
                    {{ mc.shortTitle }}
                  </span>
                </div>

                <h1 class="font-display text-display-md md:text-display-lg text-primary text-balance">
                  {{ mc.title }}
                </h1>

                <p class="font-body text-body-lg text-on-surface-variant leading-relaxed text-pretty">
                  {{ mc.subtitle }}
                </p>

                <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                  <span class="font-label text-label-sm text-primary uppercase">The ZoeBrew Standard</span>
                  <p class="font-body text-body-md text-on-surface leading-relaxed text-pretty">
                    {{ mc.standard }}
                  </p>
                </div>

                <ul class="flex flex-col gap-2">
                  @for (point of mc.keyHighlights; track $index) {
                    <li class="flex items-start gap-2 font-body text-body-sm sm:text-body-md text-on-surface-variant">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        check_circle_outline
                      </mat-icon>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>

            <!-- In-Page Section Jump Bar -->
            <nav
              aria-label="Masterclass sections"
              class="flex flex-wrap items-center gap-x-gutter-lg gap-y-2 pt-gutter-md border-t border-outline-variant"
            >
              <span class="font-label text-label-sm text-on-surface-variant uppercase">On this page</span>
              <a href="#craft-technique" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
                I. Craft &amp; Technique
              </a>
              <a href="#faults-pairings" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
                II. Faults &amp; Pairings
              </a>
              <a href="#coaching-map" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
                III. 10-Recipe Coaching Map
              </a>
              <a href="#practice-drills" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
                IV. Practice Drills &amp; Pass Standard
              </a>
            </nav>
          </div>
        </section>

        <!-- Studio Craft Gallery Pair -->
        <section class="bg-surface-container-low border-b border-outline-variant">
          <div class="max-w-7xl mx-auto px-page-margin py-gutter-xl">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              @for (photo of mc.galleryImages; track photo.url) {
                <figure class="flex flex-col gap-2">
                  <div class="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/60">
                    <app-editorial-image [src]="photo.url" [alt]="photo.alt" loading="lazy" />
                  </div>
                  <figcaption class="font-label text-label-sm text-on-surface-variant leading-snug">
                    {{ photo.caption }}
                  </figcaption>
                </figure>
              }
            </div>
          </div>
        </section>

        <!-- Section I: Craft & Technique -->
        <section id="craft-technique" class="max-w-7xl mx-auto px-page-margin py-section-sm border-b border-outline-variant scroll-mt-24">
          <div class="flex flex-col gap-gutter-xl">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-copper uppercase">Part I · Technical Execution</span>
              <h2 class="font-headline text-headline-md text-primary">Craft &amp; Technique Standards</h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
              @for (section of mc.sections; track section.heading) {
                <article class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <h3 class="font-headline text-title-lg text-on-surface">{{ section.heading }}</h3>
                  @if (section.summary) {
                    <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                      {{ section.summary }}
                    </p>
                  }
                  @if (section.ordered) {
                    <ol class="flex flex-col gap-2.5 pt-1">
                      @for (item of section.bullets; track $index; let idx = $index) {
                        <li class="flex items-start gap-gutter-sm">
                          <span class="font-headline text-title-sm text-primary tabular-nums shrink-0 pt-0.5" aria-hidden="true">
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
                        <li class="flex items-start gap-2">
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
                </article>
              }
            </div>
          </div>
        </section>

        <!-- Section II: Troubleshooting Faults & Pairing Principles -->
        <section id="faults-pairings" class="bg-surface-container-low border-b border-outline-variant scroll-mt-24">
          <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-secondary uppercase">Part II · Diagnostics</span>
                <h2 class="font-headline text-headline-md text-primary">
                  Common Faults &amp; First Diagnostic Checks
                </h2>
              </div>

              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse">
                    <thead>
                      <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Fault</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Likely Cause</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Correction / First Check</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (row of mc.faults; track row.fault) {
                        <tr class="border-b border-outline-variant/60 last:border-b-0 align-top">
                          <td class="px-gutter-lg py-3.5 font-body text-body-sm font-semibold text-on-surface">
                            {{ row.fault }}
                          </td>
                          <td class="px-gutter-lg py-3.5 font-body text-body-sm text-on-surface-variant">
                            {{ row.cause }}
                          </td>
                          <td class="px-gutter-lg py-3.5 font-body text-body-sm text-on-surface">
                            {{ row.correction }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-gutter-md">
              <h3 class="font-headline text-title-lg text-on-surface">Pairing Principles</h3>
              <ul class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                @for (pairing of mc.pairings; track $index) {
                  <li class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      local_dining
                    </mat-icon>
                    <span class="font-body text-body-sm sm:text-body-md text-on-surface leading-relaxed text-pretty">
                      {{ pairing }}
                    </span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </section>

        <!-- Section III: 10-Recipe Coaching Map -->
        <section id="coaching-map" class="max-w-7xl mx-auto px-page-margin py-section-sm border-b border-outline-variant scroll-mt-24">
          <div class="flex flex-col gap-gutter-lg">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div class="flex flex-col gap-1 max-w-2xl">
                <span class="font-label text-label-sm text-copper uppercase">Part III · Practical Repertoire</span>
                <h2 class="font-headline text-headline-md text-primary">10-Recipe Coaching Map</h2>
                <p class="font-body text-body-md text-on-surface-variant">
                  Open any signature recipe below to view its dedicated measured build sheet and sensory targets.
                </p>
              </div>
              <a
                routerLink="/signature-creations/recipes"
                [queryParams]="{ category: mc.id }"
                class="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Browse All {{ mc.shortTitle }} Recipes</span>
                <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
              </a>
            </div>

            <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant divide-y divide-outline-variant/60 overflow-hidden">
              @for (row of mc.recipeCoachingMap; track row.code) {
                <div class="px-gutter-lg py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <div class="flex flex-col gap-0.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span class="font-label text-label-md font-semibold text-primary tabular-nums">
                        {{ row.code }}
                      </span>
                      <span class="font-headline text-title-md text-on-surface">{{ row.name }}</span>
                      <span aria-hidden="true" class="text-outline">·</span>
                      <span class="font-label text-label-sm text-on-surface-variant">{{ row.focus }}</span>
                    </div>
                    <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                      {{ row.whatToPerfect }}
                    </p>
                  </div>

                  <a
                    [routerLink]="['/signature-creations/recipes', row.code]"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-outline-variant bg-surface text-primary hover:bg-primary hover:text-on-primary hover:border-primary font-label text-label-sm whitespace-nowrap shrink-0 w-fit transition-colors"
                  >
                    <span>Open Recipe</span>
                    <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                  </a>
                </div>
              }
            </div>
          </div>
        </section>

        <!-- Section IV: Practice Drills, Pass Standard & Prev/Next Masterclass -->
        <section id="practice-drills" class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl scroll-mt-24">
          <div class="flex flex-col gap-gutter-md">
            <div class="flex flex-col gap-1 max-w-2xl">
              <span class="font-label text-label-sm text-secondary uppercase">Part IV · Competency Certification</span>
              <h2 class="font-headline text-headline-md text-primary">Hands-On Practice Drills</h2>
            </div>

            <ol class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              @for (drill of mc.practiceDrills; track $index; let idx = $index) {
                <li class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex items-start gap-gutter-sm">
                  <span class="font-headline text-title-md text-primary tabular-nums shrink-0">
                    {{ formatStep(idx) }}
                  </span>
                  <p class="font-body text-body-md text-on-surface leading-relaxed text-pretty">
                    {{ drill }}
                  </p>
                </li>
              }
            </ol>
          </div>

          <!-- Pass Standard Banner -->
          <div class="rounded-2xl bg-primary text-on-primary p-gutter-xl flex flex-col sm:flex-row items-start gap-gutter-md">
            <mat-icon class="text-headline-md shrink-0 mt-0.5" aria-hidden="true">workspace_premium</mat-icon>
            <div class="flex flex-col gap-1.5 flex-1">
              <span class="font-label text-label-sm uppercase opacity-90">Masterclass Pass Standard</span>
              <p class="font-body text-body-md leading-relaxed text-pretty">{{ mc.passStandard }}</p>
            </div>
            <a
              routerLink="/our-story/academy/sensory-lab"
              class="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full bg-surface text-primary hover:bg-surface-container-low font-label text-label-sm whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Score in Sensory Lab</span>
              <mat-icon class="text-body-sm" aria-hidden="true">analytics</mat-icon>
            </a>
          </div>

          <!-- Prev / Next Masterclass Navigation -->
          <nav
            aria-label="Adjacent masterclasses"
            class="pt-gutter-lg border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
          >
            @if (previousMasterclass(); as prev) {
              <a
                [routerLink]="['/our-story/academy/masterclasses', prev.id]"
                class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center gap-gutter-md transition-colors"
              >
                <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_back</mat-icon>
                <div class="flex flex-col min-w-0">
                  <span class="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    Masterclass {{ prev.numberLabel }}
                  </span>
                  <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                    {{ prev.title }}
                  </span>
                </div>
              </a>
            } @else {
              <div></div>
            }

            @if (nextMasterclass(); as next) {
              <a
                [routerLink]="['/our-story/academy/masterclasses', next.id]"
                class="group rounded-xl border border-outline-variant bg-surface-container-lowest hover:border-primary p-gutter-md flex items-center justify-end gap-gutter-md text-right transition-colors"
              >
                <div class="flex flex-col min-w-0">
                  <span class="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                    Masterclass {{ next.numberLabel }}
                  </span>
                  <span class="font-headline text-title-md text-on-surface group-hover:text-primary truncate">
                    {{ next.title }}
                  </span>
                </div>
                <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">arrow_forward</mat-icon>
              </a>
            }
          </nav>
        </section>
      } @else {
        <section class="max-w-3xl mx-auto px-page-margin py-section-md text-center flex flex-col items-center gap-gutter-md">
          <mat-icon class="text-display-sm text-on-surface-variant" aria-hidden="true">school</mat-icon>
          <h1 class="font-headline text-headline-md text-on-surface">Masterclass Not Found</h1>
          <a
            routerLink="/our-story/academy"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">school</mat-icon>
            <span>Return to ZoeBrew Academy</span>
          </a>
        </section>
      }
    </div>
  `,
})
export class MasterclassDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  readonly allMasterclasses = CATEGORY_MASTERCLASSES;
  readonly accentClass = ACCENT_TEXT_CLASS;

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly masterclass = computed<CategoryMasterclass | null>(() =>
    getMasterclassById(this.paramMap().get('id')),
  );

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const mc = this.masterclass();
    if (!mc) {
      return [
        {label: 'Home', path: '/'},
        {label: 'Mixology', path: '/our-story/academy'},
        {label: 'ZoeBrew Academy', path: '/our-story/academy'},
      ];
    }
    return [
      {label: 'Home', path: '/'},
      {label: 'Mixology', path: '/our-story/academy'},
      {label: 'ZoeBrew Academy', path: '/our-story/academy'},
      {label: `Masterclass ${mc.numberLabel} · ${mc.shortTitle}`},
    ];
  });

  readonly previousMasterclass = computed(() => {
    const mc = this.masterclass();
    return mc ? getAdjacentMasterclass(mc.id, 'prev') : null;
  });

  readonly nextMasterclass = computed(() => {
    const mc = this.masterclass();
    return mc ? getAdjacentMasterclass(mc.id, 'next') : null;
  });

  constructor() {
    effect(() => {
      const mc = this.masterclass();
      if (mc) {
        this.titleService.setTitle(
          `Masterclass ${mc.numberLabel}: ${mc.title} — ZoeBrew Academy`,
        );
      }
    });
  }

  formatStep(index: number): string {
    return formatStepNumber(index);
  }
}
