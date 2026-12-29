import {isPlatformBrowser} from '@angular/common';
import {ChangeDetectionStrategy, Component, PLATFORM_ID, computed, effect, inject} from '@angular/core';
import {Title} from '@angular/platform-browser';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {AccentTone} from '../../data/zoebrew-data';
import {
  BLOG_ARTICLES,
  BlogArticle,
  getAdjacentBlogArticle,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from '../../data/blog-data';

@Component({
  selector: 'app-blog-article',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, AcademySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Top Context Bar -->
      <section class="max-w-5xl mx-auto px-page-margin pt-gutter-lg pb-gutter-lg flex flex-col gap-gutter-sm">
        <app-breadcrumbs [items]="breadcrumbItems()" />
        <app-academy-subnav />
      </section>

      @if (article(); as post) {
        <article>
          <!-- Editorial Article Header -->
          <header class="max-w-4xl mx-auto px-page-margin pb-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-wrap items-center gap-gutter-sm">
              <span class="font-label text-label-md uppercase" [class]="accentTextClass(post.accentTone)">
                {{ post.categoryLabel }}
              </span>
              <span class="text-outline-variant" aria-hidden="true">·</span>
              <span class="font-label text-label-md text-on-surface-variant tabular-nums">
                Story {{ formatArticleNumber(post.number) }} / {{ totalCount }}
              </span>
              <span class="text-outline-variant" aria-hidden="true">·</span>
              <span class="font-label text-label-md text-on-surface-variant">
                {{ post.readingTime }}
              </span>
            </div>

            <h1 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              {{ post.title }}
            </h1>

            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-3xl text-pretty">
              {{ post.metaDescription }}
            </p>
          </header>

          <!-- Full-Width Studio Hero Photograph -->
          <figure class="max-w-5xl mx-auto px-page-margin pb-section-sm">
            <div class="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/9]">
              <app-editorial-image [src]="post.imageUrl" [alt]="post.imageAlt" loading="eager" />
            </div>
            <figcaption class="mt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-xs">
              <span class="font-label text-label-sm text-on-surface-variant">
                {{ post.imageCaption }}
              </span>
              <span class="font-label text-label-sm text-secondary">ZoeBrew · Brewing Life.</span>
            </figcaption>
          </figure>

          <!-- Long-Form Typeset Prose -->
          <div class="max-w-3xl mx-auto px-page-margin pb-section-sm flex flex-col gap-gutter-xl">
            <!-- Opening Paragraphs -->
            <div class="flex flex-col gap-gutter-md">
              @for (para of post.introParagraphs; track $index) {
                <p
                  class="font-body text-on-surface text-pretty leading-relaxed"
                  [class]="$index === 0 ? 'text-body-lg md:text-title-md font-normal text-on-surface' : 'text-body-md md:text-body-lg text-on-surface-variant'"
                >
                  {{ para }}
                </p>
              }
            </div>

            <!-- In This Story Table of Contents (for longer technique guides) -->
            @if (tocItems().length >= 3) {
              <nav
                aria-label="In this story"
                class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span class="font-label text-label-sm uppercase text-secondary">In This Story</span>
                <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-2">
                  @for (item of tocItems(); track item.id) {
                    <li>
                      <button
                        type="button"
                        (click)="scrollToSection(item.id)"
                        class="text-left inline-flex items-baseline gap-2 font-body text-body-sm text-on-surface-variant hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                      >
                        <span class="font-label text-label-sm text-primary/70 tabular-nums shrink-0">
                          {{ formatArticleNumber($index + 1) }}
                        </span>
                        <span>{{ item.heading }}</span>
                      </button>
                    </li>
                  }
                </ol>
              </nav>
            }

            <!-- Structured Article Sections -->
            @for (section of post.sections; track $index) {
              <section
                [attr.id]="'story-section-' + $index"
                class="scroll-mt-24 flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant/60"
              >
                @if (section.heading) {
                  <h2 class="font-display text-headline-lg-mobile md:text-headline-md text-primary text-balance">
                    {{ section.heading }}
                  </h2>
                }

                @if (section.subheading) {
                  <h3 class="font-headline text-title-lg text-on-surface text-balance">
                    {{ section.subheading }}
                  </h3>
                }

                @for (para of section.paragraphs; track $index) {
                  <p class="font-body text-body-md md:text-body-lg text-on-surface-variant leading-relaxed text-pretty">
                    {{ para }}
                  </p>
                }

                @if (section.bulletItems && section.bulletItems.length > 0) {
                  <ul class="flex flex-col gap-gutter-sm my-gutter-xs pl-gutter-md border-l-2 border-primary/25">
                    @for (item of section.bulletItems; track $index) {
                      <li class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                        @if (item.lead) {
                          <strong class="font-semibold text-on-surface">{{ item.lead }}:</strong>
                        }
                        {{ item.text }}
                      </li>
                    }
                  </ul>
                }

                @if (section.numberedItems && section.numberedItems.length > 0) {
                  <ol class="flex flex-col gap-gutter-md my-gutter-xs">
                    @for (item of section.numberedItems; track $index) {
                      <li class="flex items-start gap-gutter-md p-gutter-md rounded-xl bg-surface-container-low border border-outline-variant/70">
                        <span class="w-8 h-8 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                          {{ formatArticleNumber($index + 1) }}
                        </span>
                        <div class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                          @if (item.lead) {
                            <strong class="font-semibold text-on-surface">{{ item.lead }}:</strong>
                          }
                          {{ item.text }}
                        </div>
                      </li>
                    }
                  </ol>
                }

                @if (section.subSections && section.subSections.length > 0) {
                  <div
                    class="grid gap-gutter-md my-gutter-xs"
                    [class]="section.subSections.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'"
                  >
                    @for (sub of section.subSections; track sub.heading) {
                      <div class="p-gutter-md rounded-xl bg-surface-container-lowest border border-outline-variant/80 flex flex-col gap-2">
                        <h3 class="font-headline text-title-md text-primary">{{ sub.heading }}</h3>
                        @for (subPara of sub.paragraphs; track $index) {
                          <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                            {{ subPara }}
                          </p>
                        }
                        @if (sub.bulletItems && sub.bulletItems.length > 0) {
                          <ul class="flex flex-col gap-1.5 pt-1 pl-3.5 border-l-2 border-primary/20">
                            @for (bItem of sub.bulletItems; track $index) {
                              <li class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                                @if (bItem.lead) {
                                  <strong class="font-semibold text-on-surface">{{ bItem.lead }}:</strong>
                                }
                                {{ bItem.text }}
                              </li>
                            }
                          </ul>
                        }
                        @if (sub.numberedItems && sub.numberedItems.length > 0) {
                          <ol class="flex flex-col gap-2 pt-1">
                            @for (nItem of sub.numberedItems; track $index) {
                              <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                                <span class="font-label text-label-sm text-primary font-semibold tabular-nums shrink-0 mt-0.5">
                                  {{ $index + 1 }}.
                                </span>
                                <span>
                                  @if (nItem.lead) {
                                    <strong class="font-semibold text-on-surface">{{ nItem.lead }}:</strong>
                                  }
                                  {{ nItem.text }}
                                </span>
                              </li>
                            }
                          </ol>
                        }
                      </div>
                    }
                  </div>
                }

                @if (section.table; as tbl) {
                  <div class="my-gutter-xs rounded-xl border border-outline-variant bg-surface-container-lowest overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                      <thead>
                        <tr class="bg-surface-container-low border-b border-outline-variant">
                          @for (head of tbl.headers; track head) {
                            <th
                              scope="col"
                              class="px-gutter-md py-3 font-label text-label-sm uppercase text-primary whitespace-nowrap"
                            >
                              {{ head }}
                            </th>
                          }
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-outline-variant/60">
                        @for (row of tbl.rows; track $index) {
                          <tr class="hover:bg-surface-container-low/50 transition-colors">
                            @for (cell of row; track $index) {
                              <td
                                class="px-gutter-md py-3 font-body text-body-sm align-top text-pretty"
                                [class]="$index === 0 ? 'font-semibold text-on-surface' : 'text-on-surface-variant'"
                              >
                                {{ cell }}
                              </td>
                            }
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                }
              </section>
            }

            <!-- Closing Reflections -->
            @if (post.closingParagraphs.length > 0) {
              <div class="flex flex-col gap-gutter-md pt-gutter-md border-t border-outline-variant">
                @for (para of post.closingParagraphs; track $index) {
                  <p class="font-body text-body-md md:text-body-lg text-on-surface leading-relaxed text-pretty">
                    {{ para }}
                  </p>
                }
              </div>
            }

            <!-- ZoeBrew Editorial Thought Pull-Quote -->
            @if (post.zoebrewThought) {
              <blockquote class="rounded-2xl bg-surface-container-low border-l-4 border-primary p-gutter-lg flex flex-col gap-1.5">
                <span class="font-label text-label-sm uppercase text-secondary">ZoeBrew Thought</span>
                <p class="font-display italic text-headline-sm text-primary text-pretty">
                  “{{ post.zoebrewThought }}”
                </p>
              </blockquote>
            }

            <!-- Contextual ZoeBrew Destination CTA -->
            <aside class="rounded-2xl bg-primary text-on-primary p-gutter-xl flex flex-col gap-gutter-lg">
              <div class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-on-primary-container uppercase">
                  Continue Exploring ZoeBrew
                </span>
                <p class="font-headline text-title-lg text-on-primary text-balance">
                  Taste the craft behind this story across our menu and Academy.
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-gutter-md">
                <a
                  [routerLink]="post.ctaRoute"
                  [queryParams]="post.ctaQueryParams ?? null"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface text-primary hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  <span class="font-label text-label-lg">{{ post.ctaLabel }}</span>
                  <mat-icon class="text-title-sm" aria-hidden="true">arrow_forward</mat-icon>
                </a>
                @if (post.secondaryCtaLabel && post.secondaryCtaRoute) {
                  <a
                    [routerLink]="post.secondaryCtaRoute"
                    [queryParams]="post.secondaryCtaQueryParams ?? null"
                    class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full border border-on-primary/40 text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary whitespace-nowrap shrink-0 transition-colors duration-150"
                  >
                    <mat-icon class="text-title-sm" aria-hidden="true">school</mat-icon>
                    <span class="font-label text-label-lg">{{ post.secondaryCtaLabel }}</span>
                  </a>
                }
              </div>
            </aside>

            <!-- Verified Sources & Further Reading -->
            @if (post.sources && post.sources.length > 0) {
              <section
                aria-label="Sources and further reading"
                class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span class="font-label text-label-sm uppercase text-secondary">
                  Sources &amp; Further Reading
                </span>
                <ul class="flex flex-col gap-2">
                  @for (src of post.sources; track src.url) {
                    <li>
                      <a
                        [href]="src.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 font-body text-body-sm text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
                      >
                        <mat-icon class="text-body-sm shrink-0" aria-hidden="true">open_in_new</mat-icon>
                        <span>{{ src.label }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </section>
            }

            <!-- Previous / Next Story Navigation -->
            <nav
              aria-label="Adjacent blog stories"
              class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-lg border-t border-outline-variant"
            >
              @if (prevArticle(); as prev) {
                <a
                  [routerLink]="['/our-story/blog', prev.slug]"
                  class="group p-gutter-md rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors flex flex-col gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                    <mat-icon class="text-body-sm" aria-hidden="true">arrow_back</mat-icon>
                    <span>Previous Story</span>
                  </span>
                  <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                    {{ prev.title }}
                  </span>
                </a>
              } @else {
                <div class="hidden sm:block"></div>
              }

              @if (nextArticle(); as next) {
                <a
                  [routerLink]="['/our-story/blog', next.slug]"
                  class="group p-gutter-md rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors flex flex-col sm:items-end sm:text-right gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span class="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant uppercase">
                    <span>Next Story</span>
                    <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                  </span>
                  <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                    {{ next.title }}
                  </span>
                </a>
              }
            </nav>
          </div>

          <!-- Related Stories Strip -->
          <section
            aria-label="More from the ZoeBrew Blog"
            class="bg-surface-container-low border-t border-outline-variant"
          >
            <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
              <div class="flex flex-wrap items-end justify-between gap-gutter-md">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-md text-secondary uppercase">Keep Reading</span>
                  <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
                    More from the ZoeBrew Blog.
                  </h2>
                </div>
                <a
                  routerLink="/our-story/blog"
                  class="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
                >
                  <span>View All {{ totalCount }} Stories</span>
                  <mat-icon class="text-title-sm" aria-hidden="true">arrow_forward</mat-icon>
                </a>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
                @for (rel of relatedArticles(); track rel.slug) {
                  <article class="group rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm hover:shadow-md transition-shadow flex flex-col">
                    <a
                      [routerLink]="['/our-story/blog', rel.slug]"
                      class="block aspect-[4/3] overflow-hidden bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <app-editorial-image
                        [src]="rel.imageUrl"
                        [alt]="rel.imageAlt"
                        imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </a>
                    <div class="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
                      <div class="flex flex-col gap-gutter-xs">
                        <span
                          class="font-label text-label-sm uppercase"
                          [class]="accentTextClass(rel.accentTone)"
                        >
                          {{ rel.categoryLabel }}
                        </span>
                        <h3 class="font-headline text-title-md text-on-surface leading-snug">
                          <a
                            [routerLink]="['/our-story/blog', rel.slug]"
                            class="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                          >
                            {{ rel.title }}
                          </a>
                        </h3>
                      </div>
                      <span class="font-label text-label-sm text-on-surface-variant">
                        {{ rel.readingTime }}
                      </span>
                    </div>
                  </article>
                }
              </div>
            </div>
          </section>
        </article>
      } @else {
        <!-- Story Not Found Fallback -->
        <section class="max-w-3xl mx-auto px-page-margin py-section-lg text-center flex flex-col items-center gap-gutter-md">
          <span class="w-14 h-14 rounded-full bg-surface-container text-primary flex items-center justify-center">
            <mat-icon class="text-headline-md" aria-hidden="true">article</mat-icon>
          </span>
          <h1 class="font-display text-headline-lg text-primary">Story Not Found</h1>
          <p class="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            We couldn’t find the article you were looking for. Explore all {{ totalCount }} stories in
            the ZoeBrew Blog instead.
          </p>
          <a
            routerLink="/our-story/blog"
            class="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
          >
            <mat-icon class="text-title-sm" aria-hidden="true">arrow_back</mat-icon>
            <span class="font-label text-label-lg">Return to ZoeBrew Blog</span>
          </a>
        </section>
      }
    </div>
  `,
})
export class BlogArticlePage {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly platformId = inject(PLATFORM_ID);

  readonly totalCount = BLOG_ARTICLES.length;

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    {initialValue: this.route.snapshot.paramMap.get('slug') ?? ''},
  );

  readonly article = computed<BlogArticle | undefined>(() => getBlogArticleBySlug(this.slug()));

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const current = this.article();
    if (!current) {
      return [
        {label: 'Home', path: '/'},
        {label: 'Mixology', path: '/our-story/academy'},
        {label: 'ZoeBrew Blog', path: '/our-story/blog'},
      ];
    }
    return [
      {label: 'Home', path: '/'},
      {label: 'Mixology', path: '/our-story/academy'},
      {label: 'ZoeBrew Blog', path: '/our-story/blog'},
      {label: current.title},
    ];
  });

  readonly tocItems = computed<{id: string; heading: string}[]>(() => {
    const current = this.article();
    if (!current) {
      return [];
    }
    return current.sections
      .map((section, idx) =>
        section.heading ? {id: `story-section-${idx}`, heading: section.heading} : null,
      )
      .filter((item): item is {id: string; heading: string} => item !== null);
  });

  readonly prevArticle = computed<BlogArticle | null>(() =>
    getAdjacentBlogArticle(BLOG_ARTICLES, this.slug(), 'prev'),
  );

  readonly nextArticle = computed<BlogArticle | null>(() =>
    getAdjacentBlogArticle(BLOG_ARTICLES, this.slug(), 'next'),
  );

  readonly relatedArticles = computed<BlogArticle[]>(() =>
    getRelatedBlogArticles(BLOG_ARTICLES, this.slug(), 3),
  );

  constructor() {
    effect(() => {
      const current = this.article();
      if (current) {
        this.titleService.setTitle(`${current.title} — ZoeBrew Blog | Brewing Life.`);
      } else {
        this.titleService.setTitle('ZoeBrew Blog — Our Story | Brewing Life.');
      }
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({top: 0, behavior: 'auto'});
      }
    });
  }

  scrollToSection(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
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
