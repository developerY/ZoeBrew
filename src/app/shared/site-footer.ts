import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {FOOTER_SITEMAP_COLUMNS} from '../data/navigation-data';
import {GlobalSearchState} from './global-search-state';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-surface-container-high border-t border-outline-variant" data-testid="site-footer-sitemap">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
          <!-- Brand Identity & Global Quick Search Column -->
          <div class="lg:col-span-4 flex flex-col gap-gutter-md">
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
              Brewing Life. A modern, 100% non-alcoholic beverage house uniting architectural beauty,
              steeped botanicals, specialty coffee, ceremonial matcha, and precision craft.
            </p>
            <button
              type="button"
              (click)="openSearch()"
              class="inline-flex items-center justify-between gap-gutter-md max-w-xs px-gutter-md py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <span class="inline-flex items-center gap-2">
                <mat-icon class="text-title-sm" aria-hidden="true">search</mat-icon>
                <span class="font-body text-body-sm">Search the entire site...</span>
              </span>
              <kbd class="px-1.5 py-0.5 rounded border border-outline-variant bg-surface font-label text-[11px]">
                ⌘K
              </kbd>
            </button>
          </div>

          <!-- Complete 4-Column Architectural Sitemap -->
          <nav
            aria-label="Footer sitemap"
            class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg"
          >
            @for (col of sitemapColumns; track col.heading) {
              <div class="flex flex-col gap-gutter-sm">
                <span class="font-label text-label-sm font-semibold text-primary uppercase tracking-wider">
                  {{ col.heading }}
                </span>
                <ul class="flex flex-col gap-2">
                  @for (link of col.links; track link.label) {
                    <li>
                      <a
                        [routerLink]="link.path"
                        [queryParams]="link.queryParams ?? null"
                        class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                      >
                        {{ link.label }}
                      </a>
                    </li>
                  }
                </ul>
              </div>
            }
          </nav>
        </div>

        <div class="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span class="font-label text-label-sm text-on-surface-variant">
            ZoeBrew.com · Brewing Life.
          </span>
          <span class="font-label text-label-sm text-on-surface-variant">
            100% Non-Alcoholic Modern Beverage House · Café · Walk-Up · 24/7 Drive-Through · Autonomous
          </span>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  private readonly searchState = inject(GlobalSearchState);
  readonly sitemapColumns = FOOTER_SITEMAP_COLUMNS;

  openSearch(): void {
    this.searchState.open();
  }
}
