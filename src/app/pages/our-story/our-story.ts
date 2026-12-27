import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {StorySubnav} from '../../shared/story-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ZOEBREW_IMAGES} from '../../data/zoebrew-data';
import {ACADEMY_IMAGES} from '../../data/academy-data';
import {BLOG_ARTICLES} from '../../data/blog-data';

@Component({
  selector: 'app-our-story',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, StorySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Story Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm md:pb-section-lg">
        <div class="mb-gutter-lg flex flex-col gap-gutter-sm">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-story-subnav />
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-md">
            <span class="font-label text-label-md text-secondary uppercase">Brewing Life · Our Story</span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              The Story of ZoeBrew.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              ZoeBrew was born from a simple conviction: a beverage house can be more than a coffee shop, a
              juice bar, or a tea counter. It can be a welcoming destination where beauty meets
              craftsmanship in every cup.
            </p>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[4/3]">
              <app-editorial-image
                [src]="images.storyCraft"
                alt="Handcrafted ceremonial matcha and botanical beverage preparation"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Dual Brand Philosophy: ZOE + BREW -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <!-- ZOE -->
            <div class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
              <span class="font-label text-label-md text-rose uppercase">ZOE — Beauty</span>
              <h2 class="font-display italic text-display-md-mobile md:text-display-md text-on-surface">
                Expressive &amp; Botanical.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Zoe represents the expressive, welcoming spirit behind our house—bringing warmth, color, and
                natural grace to every detail.
              </p>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li class="font-body text-body-sm text-on-surface">Beauty &amp; elegance</li>
                <li class="font-body text-body-sm text-on-surface">Creativity &amp; imagination</li>
                <li class="font-body text-body-sm text-on-surface">Flowers &amp; botanicals</li>
                <li class="font-body text-body-sm text-on-surface">Warmth &amp; hospitality</li>
              </ul>
            </div>

            <!-- BREW -->
            <div class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
              <span class="font-label text-label-md text-secondary uppercase">BREW — Craftsmanship</span>
              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface">
                Confident &amp; Precise.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Brew represents the discipline and technical care behind every pour—honoring honest
                ingredients, technique, and substance.
              </p>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li class="font-body text-body-sm text-on-surface">Craftsmanship &amp; skill</li>
                <li class="font-body text-body-sm text-on-surface">Precision &amp; detail</li>
                <li class="font-body text-body-sm text-on-surface">Quality ingredients</li>
                <li class="font-body text-body-sm text-on-surface">Energy &amp; substance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div class="p-gutter-xl rounded-xl bg-primary text-on-primary flex flex-col justify-between gap-gutter-md">
            <span class="font-label text-label-md text-on-primary-container uppercase">Our Mission</span>
            <p class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              “To bring people together through beautifully crafted beverages, creative flavors and memorable
              experiences.”
            </p>
          </div>

          <div class="p-gutter-xl rounded-xl bg-secondary text-on-secondary flex flex-col justify-between gap-gutter-md">
            <span class="font-label text-label-md text-secondary-container uppercase">Our Vision</span>
            <p class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
              “To build a modern beverage destination where everyone can discover something they love.”
            </p>
          </div>
        </div>
      </section>

      <!-- ZoeBrew Academy: Living Expression of Our Craft -->
      <section id="academy-story" class="bg-surface-container-low border-t border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container shadow-sm aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-80">
                <app-editorial-image
                  [src]="academyImages.sensoryFlight"
                  alt="Sunlit ZoeBrew sensory tasting flight with matcha, ruby kombucha, cold brew, and yuzu spritz beside a tasting notebook"
                />
              </div>
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-xs">
                <span class="font-label text-label-sm text-on-surface-variant">
                  Eight-Dimension Sensory Calibration · Café &amp; Kiosk Standards
                </span>
                <span class="font-label text-label-sm text-secondary">ZoeBrew Craft Studio</span>
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col justify-center items-start gap-gutter-md">
              <span class="font-label text-label-md text-copper uppercase">
                Part of Our Story · ZoeBrew Academy
              </span>

              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Open-Book Craftsmanship, Taught From First Principles.
              </h2>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Great hospitality begins with mastery. ZoeBrew Academy puts our ZOE + BREW philosophy into
                practice—publishing the complete training curriculum behind our 10 beverage categories,
                sensory evaluation protocols, and automated kiosk standards so anyone can build world-class
                drinks.
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant w-full">
                @for (fact of academyHighlights; track fact.title) {
                  <div class="flex flex-col gap-1">
                    <span class="font-body text-title-sm text-primary">{{ fact.title }}</span>
                    <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                      {{ fact.detail }}
                    </span>
                  </div>
                }
              </div>

              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
                <a
                  routerLink="/our-story/academy"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <mat-icon class="text-title-md" aria-hidden="true">school</mat-icon>
                  <span class="font-label text-label-lg">Explore ZoeBrew Academy</span>
                </a>

                <a
                  routerLink="/our-story/academy"
                  fragment="masterclasses"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-primary text-primary bg-surface hover:bg-surface-container-lowest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span class="font-label text-label-lg">Browse 10 Masterclasses</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- From the ZoeBrew Blog -->
      <section id="story-blog" class="border-t border-outline-variant bg-surface">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary uppercase">
                Part of Our Story · ZoeBrew Blog
              </span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Stories, Science &amp; Botanical Craft.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Read the essays behind our 78°C ceremonial matcha, zero-proof mocktail architecture,
                Persian rose-cardamom sharbat, and 72-hour pastry pairings.
              </p>
            </div>
            <a
              routerLink="/our-story/blog"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap w-fit"
            >
              <mat-icon class="text-title-md" aria-hidden="true">article</mat-icon>
              <span class="font-label text-label-lg">Explore All {{ totalBlogStories }} Blog Stories</span>
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            @for (story of featuredBlogStories; track story.slug) {
              <article class="group p-gutter-lg rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary/50 transition-colors flex flex-col justify-between gap-gutter-md">
                <div class="flex flex-col gap-gutter-sm">
                  <div class="flex items-center justify-between gap-gutter-xs">
                    <span class="font-label text-label-sm text-secondary uppercase">
                      {{ story.categoryLabel }}
                    </span>
                    <span class="font-label text-label-sm text-on-surface-variant">
                      {{ story.readingTime }}
                    </span>
                  </div>
                  <h3 class="font-headline text-title-lg text-on-surface leading-snug">
                    <a
                      [routerLink]="['/our-story/blog', story.slug]"
                      class="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded transition-colors"
                    >
                      {{ story.title }}
                    </a>
                  </h3>
                  <p class="font-body text-body-sm text-on-surface-variant line-clamp-3 text-pretty">
                    {{ story.metaDescription }}
                  </p>
                </div>
                <a
                  [routerLink]="['/our-story/blog', story.slug]"
                  class="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-primary-container pt-gutter-sm border-t border-outline-variant/60 transition-colors"
                >
                  <span>Read Story</span>
                  <mat-icon class="text-body-md transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                    arrow_forward
                  </mat-icon>
                </a>
              </article>
            }
          </div>
        </div>
      </section>
    </div>
  `,
})
export class OurStory {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story'},
  ];
  readonly images = ZOEBREW_IMAGES;
  readonly academyImages = ACADEMY_IMAGES;
  readonly totalBlogStories = BLOG_ARTICLES.length;
  readonly featuredBlogStories = BLOG_ARTICLES.slice(0, 3);

  readonly academyHighlights: readonly {title: string; detail: string}[] = [
    {
      title: '10 Category Masterclasses',
      detail: 'Coffee, kombucha, boba, matcha, smoothies, botanicals, mocktails, refreshers, cold brew & pastries.',
    },
    {
      title: 'Interactive Sensory Lab',
      detail: 'Evaluate prototypes across 8 criteria with live house-standard verdicts and fault checks.',
    },
    {
      title: '30-Day Mastery Plan',
      detail: 'Structured daily drills progressing from Apprentice Maker to Beverage Craft Innovator.',
    },
    {
      title: '16 Verified References',
      detail: 'Grounded in FDA Food Code, Specialty Coffee Association, and university extension standards.',
    },
  ];
}
