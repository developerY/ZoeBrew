import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {VisitSubnav} from '../../shared/visit-subnav';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ZOEBREW_IMAGES} from '../../data/zoebrew-data';

@Component({
  selector: 'app-visit-us',
  imports: [RouterLink, MatIconModule, EditorialImage, VisitSubnav, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Architectural Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
        <div class="mb-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
        </div>
        <div class="mb-gutter-lg">
          <app-visit-subnav />
        </div>

        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div class="flex flex-col gap-gutter-sm max-w-prose">
            <div class="flex flex-wrap items-center gap-x-gutter-sm font-label text-label-md text-secondary">
              <span>Visit Us</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Flagship Café</span>
            </div>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Visit Our Café.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Step into a sunlit, welcoming beverage house designed for discovery. Below is our
              multi-location-ready café directory—address, hours, and contact details will update as
              our flagship opens.
            </p>
          </div>

          <a
            routerLink="/visit-us/kiosk"
            class="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:bg-surface-container-low self-start lg:self-auto whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          >
            <mat-icon class="text-body-md text-primary" aria-hidden="true">directions_car</mat-icon>
            <span class="font-label text-label-md">Explore 24/7 Drive-Through Kiosk</span>
            <mat-icon class="text-body-md text-primary" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/9] md:aspect-[16/7]">
          <app-editorial-image
            [src]="images.visitInterior"
            alt="Sunlit modern ZoeBrew beverage house interior with travertine bar and botanical plants"
            loading="eager"
          />
        </div>
      </section>

      <!-- Flagship Location Card + Map Placeholder -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <!-- Flagship Info Card -->
          <article class="lg:col-span-5 p-gutter-lg md:p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-lg">
              <header class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-sm text-primary uppercase">Flagship House · Placeholder</span>
                <h2 class="font-headline text-headline-md text-on-surface">ZoeBrew Flagship</h2>
              </header>

              <dl class="flex flex-col gap-gutter-md">
                <div class="flex items-center gap-gutter-md">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">location_on</mat-icon>
                  <div>
                    <dt class="font-label text-label-sm text-on-surface-variant uppercase">Business Address</dt>
                    <dd class="font-body text-body-md text-on-surface">Address to be announced</dd>
                  </div>
                </div>
                <div class="flex items-center gap-gutter-md">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">schedule</mat-icon>
                  <div>
                    <dt class="font-label text-label-sm text-on-surface-variant uppercase">Opening Hours</dt>
                    <dd class="font-body text-body-md text-on-surface">Hours to be announced</dd>
                  </div>
                </div>
                <div class="flex items-center gap-gutter-md">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">call</mat-icon>
                  <div>
                    <dt class="font-label text-label-sm text-on-surface-variant uppercase">Phone</dt>
                    <dd class="font-body text-body-md text-on-surface">Phone number to be announced</dd>
                  </div>
                </div>
                <div class="flex items-center gap-gutter-md">
                  <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">mail</mat-icon>
                  <div>
                    <dt class="font-label text-label-sm text-on-surface-variant uppercase">Email</dt>
                    <dd class="font-body text-body-md text-on-surface">Email placeholder (ZoeBrew.com)</dd>
                  </div>
                </div>
              </dl>
            </div>

            <footer class="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center gap-gutter-md">
              <a
                routerLink="/contact"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <span class="font-label text-label-lg">Inquire With Us</span>
              </a>
              <span class="font-label text-label-sm text-on-surface-variant">Social Channels · Coming Soon</span>
            </footer>
          </article>

          <!-- Map & Directions Placeholder -->
          <div class="lg:col-span-7 rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-secondary uppercase">Map &amp; Directions</span>
              <h2 class="font-headline text-headline-md text-on-surface">Interactive Map Placeholder</h2>
              <p class="font-body text-body-md text-on-surface-variant max-w-prose">
                Once our first location address is confirmed, an interactive map and turn-by-turn
                directions will appear here.
              </p>
            </div>

            <div class="flex-1 min-h-56 rounded-lg bg-surface-container border border-outline-variant flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center">
              <mat-icon class="text-display-md text-secondary" aria-hidden="true">map</mat-icon>
              <span class="font-body text-title-md text-on-surface">Map Embed Ready</span>
              <span class="font-body text-body-sm text-on-surface-variant">
                Multi-location selector &amp; directions link ready for launch
              </span>
            </div>

            <div class="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
              <span class="font-label text-label-sm text-on-surface-variant">
                Future Expansion: Multiple Locations · Online Ordering · Rewards
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class VisitUs {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Visit Us', path: '/visit-us'},
    {label: 'Flagship Café'},
  ];
  readonly images = ZOEBREW_IMAGES;
}
