import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-surface-container-high border-t border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
          <div class="md:col-span-5 flex flex-col gap-gutter-sm">
            <a
              routerLink="/"
              aria-label="ZoeBrew — Brewing Life. Home"
              class="inline-flex items-center w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md"
            >
              <img
                src="/assets/zoebrew-logo.png"
                alt="ZoeBrew — Brewing Life."
                width="316"
                height="180"
                referrerpolicy="no-referrer"
                class="h-16 sm:h-20 w-auto object-contain"
              />
            </a>
            <p class="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              Brewing Life. A modern, non-alcoholic beverage house uniting beauty, botanicals, and craft.
            </p>
          </div>

          <div class="md:col-span-4 flex flex-col gap-gutter-sm">
            <span class="font-label text-label-md text-on-surface uppercase">Explore</span>
            <div class="grid grid-cols-2 gap-gutter-sm">
              <a routerLink="/" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Home</a>
              <a routerLink="/menu" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Menu</a>
              <a routerLink="/signature-creations" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Signature Creations</a>
              <a routerLink="/signature-creations/recipes" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">100 Signature Recipes</a>
              <a routerLink="/our-story" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Our Story</a>
              <a routerLink="/our-story/academy" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">ZoeBrew Academy</a>
              <a routerLink="/our-story/blog" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">ZoeBrew Blog</a>
              <a routerLink="/visit-us/cafe" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Visit Café</a>
              <a routerLink="/visit-us/walk-up" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Walk-Up Kiosk</a>
              <a routerLink="/visit-us/kiosk" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">24/7 Drive-Through</a>
              <a routerLink="/visit-us/autonomous-cafe" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Autonomous 24/7 Café</a>
              <a routerLink="/contact" class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors">Contact</a>
            </div>
          </div>

          <div class="md:col-span-3 flex flex-col gap-gutter-sm">
            <span class="font-label text-label-md text-on-surface uppercase">Locations &amp; Inquiries</span>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty">
              Location details, opening hours, and partnership inquiries coming soon at ZoeBrew.com.
            </p>
          </div>
        </div>

        <div class="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span class="font-label text-label-sm text-on-surface-variant">ZoeBrew.com · Brewing Life.</span>
          <span class="font-label text-label-sm text-on-surface-variant">100% Non-Alcoholic Modern Beverage House</span>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {}
