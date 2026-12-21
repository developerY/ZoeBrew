import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

interface NavLinkItem {
  label: string;
  path: string;
  exact: boolean;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <!-- Brand Wordmark -->
        <a
          routerLink="/"
          (click)="closeMenu()"
          class="inline-flex items-center gap-gutter-sm shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md"
        >
          <svg class="w-8 h-8 text-primary shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="16.5" stroke="currentColor" stroke-width="1.25"></circle>
            <path
              d="M18 7C14 12 12 16.5 12 20.5C12 24.09 14.69 27 18 27C21.31 27 24 24.09 24 20.5C24 16.5 22 12 18 7Z"
              stroke="currentColor"
              stroke-width="1.4"
            ></path>
            <path
              d="M18 11V27M18 18L22 15M18 21L14 18"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
            ></path>
          </svg>
          <span class="inline-flex items-baseline">
            <span class="font-display italic text-headline-md text-primary leading-none">Zoe</span>
            <span class="font-body font-semibold text-title-lg text-secondary tracking-tight leading-none">Brew</span>
          </span>
        </a>

        <!-- Desktop Navigation -->
        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-gutter-xl">
          @for (item of navLinks; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-primary border-b-2 border-primary"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              class="font-label text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent pb-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-150 ease-out"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <!-- Header Actions -->
        <div class="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <a
            routerLink="/menu"
            (click)="closeMenu()"
            class="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out"
          >
            <span class="font-label text-label-lg">Explore Menu</span>
          </a>

          <a
            routerLink="/menu"
            (click)="closeMenu()"
            class="sm:hidden inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 transition-colors duration-150 ease-out"
          >
            <span class="font-label text-label-md">Menu</span>
          </a>

          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-label]="menuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-nav-drawer"
            class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 ease-out shrink-0"
          >
            <mat-icon class="text-title-lg" aria-hidden="true">{{ menuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      <!-- Mobile Expandable Navigation Drawer -->
      @if (menuOpen()) {
        <div id="mobile-nav-drawer" class="lg:hidden border-t border-outline-variant bg-surface-container-low">
          <nav aria-label="Mobile navigation" class="max-w-7xl mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
            @for (item of navLinks; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="text-primary font-semibold"
                [routerLinkActiveOptions]="{ exact: item.exact }"
                (click)="closeMenu()"
                class="font-label text-label-lg text-on-surface-variant hover:text-primary py-gutter-xs transition-colors duration-150"
              >
                {{ item.label }}
              </a>
            }
            <a
              routerLink="/menu"
              (click)="closeMenu()"
              class="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container mt-gutter-xs transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Explore Menu</span>
            </a>
          </nav>
        </div>
      }
    </header>
  `,
})
export class SiteHeader {
  readonly menuOpen = signal(false);

  readonly navLinks: NavLinkItem[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Menu', path: '/menu', exact: false },
    { label: 'Signature Creations', path: '/signature-creations', exact: false },
    { label: 'Our Story', path: '/our-story', exact: false },
    { label: 'Visit Us', path: '/visit-us', exact: false },
    { label: 'Contact', path: '/contact', exact: false },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
