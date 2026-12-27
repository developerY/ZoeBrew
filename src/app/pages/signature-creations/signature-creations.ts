import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {SignatureSubnav} from '../../shared/signature-subnav';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  ACCENT_TEXT_CLASS,
  SEASONAL_COLLECTIONS,
  SIGNATURE_CREATIONS,
  ZOEBREW_IMAGES,
} from '../../data/zoebrew-data';
import {ACADEMY_IMAGES, MasterclassId} from '../../data/academy-data';

interface SignatureAcademyCard {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  masterclassId: MasterclassId;
}

interface SignatureAcademyPillar {
  number: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-signature-creations',
  imports: [RouterLink, MatIconModule, EditorialImage, SignatureSubnav, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Discovery Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm">
        <div class="mb-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
        </div>
        <div class="mb-gutter-lg">
          <app-signature-subnav />
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col items-start gap-gutter-md">
            <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-sage-container text-on-sage-container">
              <mat-icon class="text-label-lg" aria-hidden="true">auto_awesome</mat-icon>
              <span class="font-label text-label-md">Crafted with Creativity · 100% Non-Alcoholic</span>
            </span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Signature Creations.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Where botanical imagination meets beverage craft. Explore our illustrative collection of
              layered pours, floral infusions, zero-proof mocktails, and seasonal releases.
            </p>
            <a
              routerLink="/signature-creations/recipes"
              class="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
            >
              <mat-icon class="text-body-md" aria-hidden="true">menu_book</mat-icon>
              <span class="font-label text-label-lg">Explore 100 Signature Recipes</span>
            </a>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[4/3]">
              <app-editorial-image
                [src]="images.seasonalFloral"
                alt="Four seasonal non-alcoholic botanical beverages"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Editorial Showcase Grid -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            @for (creation of creations; track creation.id) {
              <a
                [routerLink]="['/menu', creation.linkedCategory]"
                class="group h-full flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                  <app-editorial-image
                    [src]="creation.imageUrl"
                    [alt]="creation.imageAlt"
                    imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                </div>
                <div class="flex flex-col gap-gutter-sm p-gutter-lg flex-1">
                  <span class="font-label text-label-sm uppercase" [class]="accentClass[creation.accentTone]">
                    {{ creation.kicker }}
                  </span>
                  <h2 class="font-headline text-title-lg text-on-surface">{{ creation.name }}</h2>
                  <p class="font-body text-body-md text-on-surface-variant text-pretty">
                    {{ creation.description }}
                  </p>
                </div>
              </a>
            }
          </div>
        </div>
      </section>

      <!-- Seasonal Collection Band -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="flex flex-col gap-gutter-sm max-w-prose mb-gutter-xl">
          <span class="font-label text-label-md text-secondary uppercase">Seasonal Calendar</span>
          <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Four Seasons of Discovery.
          </h2>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            Our seasonal menu evolves throughout the year to celebrate fresh blooms, orchard harvests, and
            festive gatherings.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          @for (season of seasons; track season.id) {
            <div class="p-gutter-lg rounded-lg flex flex-col gap-gutter-xs" [class]="season.containerClass">
              <span class="font-label text-label-sm uppercase">{{ season.season }}</span>
              <h3 class="font-headline text-title-lg">{{ season.title }}</h3>
              <p class="font-body text-body-sm">{{ season.description }}</p>
            </div>
          }
        </div>
      </section>

      <!-- ZoeBrew Academy Technique & Coaching Section -->
      <section id="academy-craft" class="bg-surface-container-low border-t border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm max-w-2xl">
              <span class="font-label text-label-md text-secondary uppercase">
                ZoeBrew Academy · Technique Behind Every Pour
              </span>
              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Go Behind the Glass with ZoeBrew Academy.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Every layered botanical pour, zero-proof coupe, and ceremonial matcha creation is backed by
                measured craft. Study our 10 category masterclasses and follow 100 recipe coaching maps to
                reproduce ZoeBrew standards with confidence.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-gutter-md shrink-0">
              <a
                routerLink="/our-story/academy"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
              >
                <mat-icon class="text-title-md" aria-hidden="true">school</mat-icon>
                <span class="font-label text-label-lg">Enter ZoeBrew Academy</span>
              </a>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <!-- Visual Technique Duo -->
            <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
              @for (item of academySpotlights; track item.id) {
                <a
                  [routerLink]="['/our-story/academy/masterclasses', item.masterclassId]"
                  class="group h-full flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                >
                  <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                    <app-editorial-image
                      [src]="item.imageUrl"
                      [alt]="item.imageAlt"
                      imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                    />
                  </div>
                  <div class="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-label text-label-sm text-copper uppercase">{{ item.kicker }}</span>
                      <mat-icon
                        class="text-title-md text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </mat-icon>
                    </div>
                    <h3 class="font-headline text-title-lg text-on-surface">{{ item.title }}</h3>
                    <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                      {{ item.summary }}
                    </p>
                  </div>
                </a>
              }
            </div>

            <!-- Craft Curriculum Bridge -->
            <div class="lg:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-primary uppercase">Inside the Curriculum</span>
                  <h3 class="font-headline text-headline-sm text-on-surface text-balance">
                    Turn Inspiration Into Repeatable Craft.
                  </h3>
                </div>

                <ol class="flex flex-col divide-y divide-outline-variant/70">
                  @for (pillar of academyPillars; track pillar.number) {
                    <li class="py-3 first:pt-0 last:pb-0 flex items-baseline gap-gutter-sm">
                      <span class="font-label text-label-sm text-secondary tabular-nums shrink-0">
                        {{ pillar.number }}
                      </span>
                      <div class="flex flex-col gap-0.5">
                        <span class="font-body text-title-sm text-on-surface">{{ pillar.title }}</span>
                        <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                          {{ pillar.detail }}
                        </span>
                      </div>
                    </li>
                  }
                </ol>
              </div>

              <div class="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                <a
                  routerLink="/our-story/academy/sensory-lab"
                  class="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-secondary transition-colors whitespace-nowrap"
                >
                  <span>Open Live Sensory Scorecard</span>
                  <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class SignatureCreations {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Signature Creations'},
  ];
  readonly images = ZOEBREW_IMAGES;
  readonly creations = SIGNATURE_CREATIONS;
  readonly seasons = SEASONAL_COLLECTIONS;
  readonly accentClass = ACCENT_TEXT_CLASS;

  readonly academySpotlights: readonly SignatureAcademyCard[] = [
    {
      id: 'botanical-restraint',
      kicker: 'Masterclass 06 · Botanicals',
      title: 'Botanical & Floral Restraint',
      summary: 'Verify food-grade rose, hibiscus, and herb sources and steep on timed curves so aroma stays luminous, never perfumey.',
      imageUrl: ACADEMY_IMAGES.botanicalLab,
      imageAlt: 'Flat-lay of Damascus rosebuds, hibiscus petals, rosemary, green cardamom, and glass infusion carafes',
      masterclassId: 'botanical-floral',
    },
    {
      id: 'zero-proof-structure',
      kicker: 'Masterclass 07 · Mocktails',
      title: 'Zero-Proof Structure & Citrus',
      summary: 'Master shaking versus stirring, ice dilution, double-straining, and expressed peel oils for layered adult depth.',
      imageUrl: ACADEMY_IMAGES.mocktailCraft,
      imageAlt: 'Hands expressing pink grapefruit zest over a ruby hibiscus mocktail beside copper shaker tins',
      masterclassId: 'mocktails',
    },
  ];

  readonly academyPillars: readonly SignatureAcademyPillar[] = [
    {
      number: '01',
      title: 'Flavor Architecture',
      detail: 'Balance aroma, sweetness, acidity, bitterness, body, texture, and finish in every glass.',
    },
    {
      number: '02',
      title: '100 Recipe Coaching Maps',
      detail: 'Every signature recipe pairs with a focused craft drill and fault-correction guide.',
    },
    {
      number: '03',
      title: '8-Dimension Sensory Lab',
      detail: 'Score prototypes live on a 1–5 scale and flag anything below house standard.',
    },
    {
      number: '04',
      title: 'Garnish & Glassware Poise',
      detail: 'Food-safe, aromatic finishes that serve the flavor instead of cluttering the rim.',
    },
  ];
}
