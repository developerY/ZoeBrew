import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology-infographic',
  imports: [RouterLink, MatIconModule, Breadcrumbs, TechnologySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'exitFullscreen()',
  },
  template: `
    <div class="bg-surface">
      <!-- Top Architectural Context Bar -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg">
        <app-breadcrumbs [items]="breadcrumbs" />
        <div class="mt-3">
          <app-technology-subnav />
        </div>
      </section>

      <!-- Compact Editorial Intro Header -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-xl pb-gutter-lg">
        <div class="max-w-3xl flex flex-col gap-2">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Interactive Visual Dossier · Automated Beverage Pavilion Mk.I
          </span>
          <h1 class="font-headline text-display-sm sm:text-headline-lg text-on-surface leading-tight">
            Interactive Pavilion Blueprint Infographic
          </h1>
          <p class="font-body text-body-md text-on-surface-variant leading-relaxed">
            Simulate parallel walk-up orders with live Gantt timing, explore nine interactive
            hardware and queueing charts, filter 13 industry benchmarks, and orbit the 3D EBITDA
            landscape surface.
          </p>
        </div>
      </section>

      <!-- Embedded Interactive Infographic Frame (Supports In-App Full-Screen Theater Mode) -->
      <section
        [class]="
          isFullscreen()
            ? 'fixed inset-0 z-50 bg-surface flex flex-col p-3 sm:p-4'
            : 'max-w-7xl mx-auto px-page-margin pb-section-sm'
        "
        data-testid="infographic-viewer-shell"
      >
        <div
          [class]="
            isFullscreen()
              ? 'flex-1 flex flex-col rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-md overflow-hidden'
              : 'rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col'
          "
        >
          <!-- Single-Row Canvas Utility Header -->
          <div
            class="px-4 py-2.5 border-b border-outline-variant bg-surface-container-low/80 flex items-center justify-between gap-3"
          >
            <div class="flex items-center gap-2 min-w-0">
              <mat-icon class="text-body-lg text-primary shrink-0" aria-hidden="true">insights</mat-icon>
              <span class="font-label text-label-sm text-on-surface font-medium truncate">
                ZoeBrew Automated Beverage Pavilion · 2027 Interactive Blueprint
              </span>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <button
                type="button"
                (click)="scrollToTop()"
                data-testid="infographic-reset-top"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary hover:text-primary font-label text-label-sm text-on-surface-variant transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <mat-icon class="text-[16px] leading-none" aria-hidden="true">vertical_align_top</mat-icon>
                <span class="hidden sm:inline">Top</span>
              </button>
              <button
                type="button"
                (click)="toggleFullscreen()"
                data-testid="infographic-toolbar-fullscreen"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <mat-icon class="text-[16px] leading-none" aria-hidden="true">
                  {{ isFullscreen() ? 'close_fullscreen' : 'fullscreen' }}
                </mat-icon>
                <span>{{ isFullscreen() ? 'Exit Full-Screen' : 'Full-Screen View' }}</span>
              </button>
            </div>
          </div>

          <!-- Same-Origin Embedded HTML Infographic -->
          <iframe
            #infographicFrame
            src="/assets/aistudio/zoebrew_automated_beverage_pavilion_infographic_5ba7da1a.html"
            title="ZoeBrew Automated Beverage Pavilion Interactive Infographic"
            data-testid="technology-infographic-iframe"
            loading="eager"
            class="w-full border-0 bg-[#FAF6EE]"
            [class]="isFullscreen() ? 'flex-1 min-h-0' : 'h-[82vh] min-h-[760px]'"
          ></iframe>
        </div>
      </section>

      <!-- Bottom Chapter Navigation -->
      @if (!isFullscreen()) {
        <section class="max-w-7xl mx-auto px-page-margin pb-section-sm">
          <div class="pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <a
              routerLink="/technology/economics"
              class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
              <span>Previous: Economics &amp; Rollout</span>
            </a>
            <a
              routerLink="/technology"
              class="inline-flex items-center gap-2 font-label text-label-md text-primary hover:underline underline-offset-4"
            >
              <span>Return to Pavilion Blueprint Overview</span>
              <mat-icon class="text-body-md" aria-hidden="true">north_east</mat-icon>
            </a>
          </div>
        </section>
      }
    </div>
  `,
})
export class TechnologyInfographic {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology', path: '/technology'},
    {label: 'Interactive Infographic'},
  ];

  readonly isFullscreen = signal<boolean>(false);

  private readonly iframeRef = viewChild<ElementRef<HTMLIFrameElement>>('infographicFrame');

  scrollToTop(): void {
    const frame = this.iframeRef()?.nativeElement;
    if (!frame) {
      return;
    }
    try {
      frame.contentWindow?.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      // Ignore if iframe is not yet ready
    }
  }

  toggleFullscreen(): void {
    this.isFullscreen.update((v) => !v);
  }

  exitFullscreen(): void {
    if (this.isFullscreen()) {
      this.isFullscreen.set(false);
    }
  }
}
