import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {AccentTone} from '../../data/zoebrew-data';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategoryId,
  filterBlogArticles,
} from '../../data/blog-data';

@Component({
  selector: 'app-blog',
  imports: [ReactiveFormsModule, RouterLink, MatIconModule, EditorialImage, Breadcrumbs, AcademySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Editorial Journal Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
        <div class="mb-gutter-lg flex flex-col gap-gutter-sm">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-academy-subnav />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end pb-gutter-xl border-b border-outline-variant">
          <div class="lg:col-span-8 flex flex-col gap-gutter-md">
            <span class="font-label text-label-md text-secondary uppercase">
              Brewing Life · Mixology Journal
            </span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              The ZoeBrew Blog.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
              Craft essays, botanical heritage, fermentation science, and pairing guides from inside our
              100% non-alcoholic beverage house—written from first principles for curious drinkers and
              makers alike.
            </p>
          </div>

          <div class="lg:col-span-4 flex flex-col lg:items-end gap-gutter-sm">
            <div class="flex flex-wrap lg:justify-end items-center gap-gutter-md text-on-surface-variant">
              <span class="inline-flex items-center gap-1.5 font-label text-label-md text-primary">
                <mat-icon class="text-body-md" aria-hidden="true">article</mat-icon>
                <span>{{ totalCount }} Editorial Stories</span>
              </span>
              <span class="text-outline-variant" aria-hidden="true">·</span>
              <span class="font-label text-label-md text-secondary">100% Non-Alcoholic Craft</span>
            </div>
            <p class="font-body text-body-sm text-on-surface-variant lg:text-right max-w-xs text-pretty">
              Every article pairs studio drink photography with measurable techniques from our cafés,
              kiosks, and Academy.
            </p>
          </div>
        </div>
      </section>

      <!-- Search & Category Filter Bar -->
      <section class="max-w-7xl mx-auto px-page-margin pb-gutter-xl">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <!-- Category Filters -->
          <div
            role="group"
            aria-label="Filter stories by topic"
            class="flex flex-wrap items-center gap-2"
          >
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                (click)="selectCategory(cat.id)"
                [attr.aria-pressed]="selectedCategory() === cat.id"
                class="px-3.5 py-2 rounded-full font-label text-label-sm border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap"
                [class]="
                  selectedCategory() === cat.id
                    ? 'bg-primary text-on-primary border-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                "
              >
                {{ cat.label }}
              </button>
            }
          </div>

          <!-- Search Input -->
          <div class="relative w-full lg:w-72 shrink-0">
            <label for="blog-search-input" class="sr-only">Search ZoeBrew Blog stories</label>
            <mat-icon
              class="text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </mat-icon>
            <input
              id="blog-search-input"
              type="search"
              [formControl]="searchControl"
              placeholder="Search matcha, kombucha, 78°C..."
              class="w-full pl-11 pr-10 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
            />
            @if (searchQuery().trim().length > 0) {
              <button
                type="button"
                (click)="clearSearch()"
                aria-label="Clear blog search"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
              >
                <mat-icon class="text-body-md" aria-hidden="true">close</mat-icon>
              </button>
            }
          </div>
        </div>

        @if (isFiltered()) {
          <div class="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant/60">
            <p class="font-label text-label-md text-on-surface-variant">
              Showing {{ filteredArticles().length }} of {{ totalCount }} stories
            </p>
            <button
              type="button"
              (click)="resetFilters()"
              class="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              <mat-icon class="text-body-md" aria-hidden="true">restart_alt</mat-icon>
              <span>Reset Filters</span>
            </button>
          </div>
        }
      </section>

      <!-- Featured Lead Story (shown when browsing unfiltered journal) -->
      @if (featuredArticle(); as lead) {
        <section aria-label="Featured story" class="max-w-7xl mx-auto px-page-margin pb-section-sm">
          <article class="group rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow duration-200">
            <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <a
                [routerLink]="['/our-story/blog', lead.slug]"
                class="lg:col-span-7 block overflow-hidden bg-surface-container aspect-[16/10] lg:aspect-auto lg:min-h-96 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <app-editorial-image
                  [src]="lead.imageUrl"
                  [alt]="lead.imageAlt"
                  loading="eager"
                  imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </a>

              <div class="lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div class="flex flex-col gap-gutter-md">
                  <div class="flex flex-wrap items-center gap-gutter-sm">
                    <span class="font-label text-label-sm uppercase text-secondary">
                      {{ lead.isFlagshipGuide ? 'Start Here · Flagship Guide' : 'Featured Story · 01' }}
                    </span>
                    <span class="text-outline-variant" aria-hidden="true">·</span>
                    <span class="font-label text-label-sm uppercase" [class]="accentTextClass(lead.accentTone)">
                      {{ lead.categoryLabel }}
                    </span>
                    <span class="text-outline-variant" aria-hidden="true">·</span>
                    <span class="font-label text-label-sm text-on-surface-variant">
                      {{ lead.readingTime }}
                    </span>
                  </div>

                  <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                    <a
                      [routerLink]="['/our-story/blog', lead.slug]"
                      class="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                    >
                      {{ lead.title }}
                    </a>
                  </h2>

                  <p class="font-body text-body-md text-on-surface-variant text-pretty">
                    {{ lead.metaDescription }}
                  </p>
                </div>

                <div class="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                  <a
                    [routerLink]="['/our-story/blog', lead.slug]"
                    class="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
                  >
                    <span class="font-label text-label-lg">{{ lead.isFlagshipGuide ? 'Read Flagship Guide' : 'Read Full Story' }}</span>
                    <mat-icon class="text-title-sm" aria-hidden="true">arrow_forward</mat-icon>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </section>
      }

      <!-- Stories Grid or Empty State -->
      <section aria-label="Blog articles" class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        @if (gridArticles().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
            @for (article of gridArticles(); track article.slug) {
              <article
                class="group rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
              >
                <a
                  [routerLink]="['/our-story/blog', article.slug]"
                  class="block aspect-[4/3] overflow-hidden bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <app-editorial-image
                    [src]="article.imageUrl"
                    [alt]="article.imageAlt"
                    [loading]="article.number <= 4 ? 'eager' : 'lazy'"
                    imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <div class="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div class="flex flex-col gap-gutter-sm">
                    <div class="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span
                        class="font-label text-label-sm uppercase"
                        [class]="accentTextClass(article.accentTone)"
                      >
                        {{ article.categoryLabel }}
                      </span>
                      <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {{ formatArticleNumber(article.number) }} · {{ article.readingTime }}
                      </span>
                    </div>

                    <h2 class="font-headline text-title-lg text-on-surface text-balance leading-snug">
                      <a
                        [routerLink]="['/our-story/blog', article.slug]"
                        class="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                      >
                        {{ article.title }}
                      </a>
                    </h2>

                    <p class="font-body text-body-sm text-on-surface-variant line-clamp-3 text-pretty">
                      {{ article.metaDescription }}
                    </p>
                  </div>

                  <div class="pt-gutter-sm border-t border-outline-variant/70 flex items-center justify-between">
                    <a
                      [routerLink]="['/our-story/blog', article.slug]"
                      class="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                    >
                      <span>Read Story</span>
                      <mat-icon class="text-body-md transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </mat-icon>
                    </a>
                  </div>
                </div>
              </article>
            }
          </div>
        } @else {
          <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-section-sm text-center flex flex-col items-center gap-gutter-md">
            <span class="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center">
              <mat-icon class="text-headline-sm" aria-hidden="true">search_off</mat-icon>
            </span>
            <h2 class="font-headline text-headline-md text-on-surface">
              No stories match your current filter.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Try searching for a craft topic like matcha, kombucha, boba, mocktails, or croissants—or
              reset to explore all {{ totalCount }} ZoeBrew stories.
            </p>
            <button
              type="button"
              (click)="resetFilters()"
              class="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
            >
              <mat-icon class="text-body-md" aria-hidden="true">restart_alt</mat-icon>
              <span class="font-label text-label-lg">Reset Filters</span>
            </button>
          </div>
        }
      </section>
    </div>
  `,
})
export class Blog {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Mixology', path: '/our-story/academy'},
    {label: 'ZoeBrew Blog'},
  ];
  readonly categories = BLOG_CATEGORIES;
  readonly totalCount = BLOG_ARTICLES.length;

  readonly selectedCategory = signal<BlogCategoryId>('all');
  readonly searchControl = new FormControl('', {nonNullable: true});
  readonly searchQuery = toSignal(this.searchControl.valueChanges, {initialValue: ''});

  readonly isFiltered = computed(
    () => this.selectedCategory() !== 'all' || this.searchQuery().trim().length > 0,
  );

  readonly filteredArticles = computed<BlogArticle[]>(() =>
    filterBlogArticles(BLOG_ARTICLES, this.selectedCategory(), this.searchQuery()),
  );

  readonly featuredArticle = computed<BlogArticle | null>(() => {
    if (this.isFiltered()) {
      return null;
    }
    const matches = this.filteredArticles();
    return matches.find((a) => a.isFlagshipGuide) ?? matches[0] ?? null;
  });

  readonly gridArticles = computed<BlogArticle[]>(() => {
    const matches = this.filteredArticles();
    const lead = this.featuredArticle();
    if (!this.isFiltered() && lead) {
      return matches.filter((a) => a.slug !== lead.slug);
    }
    return matches;
  });

  selectCategory(categoryId: BlogCategoryId): void {
    this.selectedCategory.set(categoryId);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.searchControl.setValue('');
  }

  formatArticleNumber(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  accentTextClass(tone: AccentTone): string {
    switch (tone) {
      case 'sage':
        return 'text-sage';
      case 'rose':
        return 'text-rose';
      case 'copper':
        return 'text-copper';
      case 'citrus':
        return 'text-citrus';
      case 'lavender':
        return 'text-lavender';
      case 'gold':
        return 'text-gold';
      case 'secondary':
        return 'text-secondary';
      case 'primary':
      default:
        return 'text-primary';
    }
  }
}
