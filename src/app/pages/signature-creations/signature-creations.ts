import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {SignatureSubnav} from '../../shared/signature-subnav';
import {
  ACCENT_TEXT_CLASS,
  SEASONAL_COLLECTIONS,
  SIGNATURE_CREATIONS,
  ZOEBREW_IMAGES,
} from '../../data/zoebrew-data';

@Component({
  selector: 'app-signature-creations',
  imports: [RouterLink, MatIconModule, EditorialImage, SignatureSubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Discovery Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-section-sm">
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
                routerLink="/menu"
                [queryParams]="{ category: creation.linkedCategory }"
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
    </div>
  `,
})
export class SignatureCreations {
  readonly images = ZOEBREW_IMAGES;
  readonly creations = SIGNATURE_CREATIONS;
  readonly seasons = SEASONAL_COLLECTIONS;
  readonly accentClass = ACCENT_TEXT_CLASS;
}
