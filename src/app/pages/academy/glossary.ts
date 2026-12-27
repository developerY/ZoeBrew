import {ChangeDetectionStrategy, Component, computed} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';
import {startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  ACADEMY_OVERVIEW,
  ACADEMY_SOURCES,
  EDITORIAL_POLICY_PILLARS,
  GLOSSARY_TERMS,
  filterGlossaryTerms,
} from '../../data/academy-data';

@Component({
  selector: 'app-academy-glossary',
  imports: [ReactiveFormsModule, MatIconModule, Breadcrumbs, AcademySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Page Header, Breadcrumbs & Academy Subnav -->
      <section class="bg-surface border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-academy-subnav />

          <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pt-gutter-xs">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-copper uppercase">
                ZoeBrew Academy · Parts IV &amp; V · Shared Craft Language &amp; Research
              </span>
              <h1 class="font-display text-display-md md:text-display-lg text-primary text-balance">
                Craft Glossary &amp; Verified Sources.
              </h1>
              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant leading-relaxed text-pretty">
                A shared professional beverage vocabulary backed by 16 verified academic, regulatory,
                and specialty-craft references.
              </p>
            </div>

            <div class="flex items-center gap-gutter-sm w-full md:w-96 shrink-0">
              <div class="relative flex-1">
                <label for="glossary-page-search" class="sr-only">Search beverage craft glossary</label>
                <mat-icon
                  class="text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </mat-icon>
                <input
                  id="glossary-page-search"
                  type="search"
                  [formControl]="glossarySearchControl"
                  placeholder="Search terms (e.g., microfoam, TDS, channeling)..."
                  class="w-full pl-11 pr-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none focus:border-primary"
                />
              </div>
              @if (glossaryQuery().trim().length > 0) {
                <button
                  type="button"
                  (click)="clearSearch()"
                  class="px-3.5 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest font-label text-label-sm text-on-surface-variant hover:text-primary hover:border-primary shrink-0 transition-colors"
                >
                  Clear
                </button>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Glossary Grid -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm border-b border-outline-variant flex flex-col gap-gutter-lg">
        <p class="font-label text-label-sm text-on-surface-variant tabular-nums">
          Showing {{ filteredGlossary().length }} of {{ totalTerms }} professional beverage terms
        </p>

        @if (filteredGlossary().length > 0) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            @for (item of filteredGlossary(); track item.term) {
              <article class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                <h2 class="font-headline text-title-sm text-primary">{{ item.term }}</h2>
                <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                  {{ item.meaning }}
                </p>
              </article>
            }
          </div>
        } @else {
          <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-2">
            <mat-icon class="text-headline-md text-on-surface-variant" aria-hidden="true">search_off</mat-icon>
            <p class="font-headline text-title-md text-on-surface">
              No glossary terms match “{{ glossaryQuery() }}”
            </p>
            <button
              type="button"
              (click)="clearSearch()"
              class="mt-1 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm"
            >
              Show All {{ totalTerms }} Terms
            </button>
          </div>
        }
      </section>

      <!-- Verified Sources & Editorial Validation Policy -->
      <section class="bg-surface-container-low">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div class="flex flex-col gap-1 max-w-2xl">
            <span class="font-label text-label-sm text-secondary uppercase">
              Part V · 16 Verified References
            </span>
            <h2 class="font-headline text-headline-md text-primary">
              Academic, Regulatory &amp; Industry Sources
            </h2>
            <p class="font-body text-body-md text-on-surface-variant">
              FDA Food Code, Specialty Coffee Association, University Extensions, and beverage craft standards supporting ZoeBrew Academy.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            @for (src of sources; track src.id) {
              <a
                [href]="src.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-start justify-between gap-gutter-sm hover:border-primary transition-colors"
              >
                <div class="flex flex-col gap-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="font-label text-label-sm text-copper font-semibold tabular-nums">
                      [{{ src.id }}]
                    </span>
                    <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                      {{ src.title }}
                    </span>
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                    {{ src.description }}
                  </p>
                </div>
                <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                  open_in_new
                </mat-icon>
              </a>
            }
          </div>

          <div class="pt-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-md">
            <h3 class="font-headline text-title-lg text-on-surface">
              Editorial &amp; Validation Policy for ZoeBrew.com
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              @for (pillar of editorialPillars; track pillar.title) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1">
                  <span class="font-headline text-title-sm text-primary">{{ pillar.title }}</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                    {{ pillar.detail }}
                  </p>
                </div>
              }
            </div>
            <p class="font-label text-label-sm text-on-surface-variant">{{ overview.safetyNote }}</p>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AcademyGlossary {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'ZoeBrew Academy', path: '/our-story/academy'},
    {label: 'Glossary & Sources'},
  ];

  readonly overview = ACADEMY_OVERVIEW;
  readonly sources = ACADEMY_SOURCES;
  readonly editorialPillars = EDITORIAL_POLICY_PILLARS;
  readonly totalTerms = GLOSSARY_TERMS.length;

  readonly glossarySearchControl = new FormControl('', {nonNullable: true});
  readonly glossaryQuery = toSignal(
    this.glossarySearchControl.valueChanges.pipe(startWith('')),
    {initialValue: ''},
  );

  readonly filteredGlossary = computed(() =>
    filterGlossaryTerms(GLOSSARY_TERMS, this.glossaryQuery()),
  );

  clearSearch(): void {
    this.glossarySearchControl.setValue('');
  }
}
