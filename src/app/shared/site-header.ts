import {ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal} from '@angular/core';
import {NavigationEnd, Router, RouterLink, RouterLinkActive} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {filter, map, startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';

interface NavLinkItem {
  label: string;
  path: string;
  exact: boolean;
}

interface NavSubLink {
  label: string;
  description: string;
  path: string;
  icon: string;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeAll()',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <header class="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin py-gutter-sm sm:py-3 flex items-center justify-between gap-gutter-lg">
        <!-- Brand Logo -->
        <a
          routerLink="/"
          (click)="closeAll()"
          aria-label="ZoeBrew — Brewing Life. Home"
          class="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md"
        >
          <img
            src="/assets/zoebrew-logo.png"
            alt="ZoeBrew — Brewing Life."
            width="316"
            height="180"
            referrerpolicy="no-referrer"
            class="h-11 sm:h-14 w-auto object-contain"
          />
        </a>

        <!-- Desktop Navigation -->
        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-xl">
          @for (item of primaryLinksBeforeSignature; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-primary border-b-2 border-primary"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              (click)="closeAll()"
              class="font-label text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent pb-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-150 ease-out"
            >
              {{ item.label }}
            </a>
          }

          <!-- Signature Creations Modern Dropdown -->
          <div class="relative">
            <button
              type="button"
              (click)="toggleSignatureDropdown($event)"
              [attr.aria-expanded]="signatureOpen()"
              aria-haspopup="menu"
              aria-controls="desktop-signature-menu"
              class="inline-flex items-center gap-1 font-label text-label-lg hover:text-primary border-b-2 pb-gutter-xs whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm transition-colors duration-150 ease-out"
              [class]="
                isSignatureActive()
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant border-transparent'
              "
            >
              <span>Signature Creations</span>
              <mat-icon class="text-body-md" aria-hidden="true">
                {{ signatureOpen() ? 'expand_less' : 'expand_more' }}
              </mat-icon>
            </button>

            @if (signatureOpen()) {
              <div
                id="desktop-signature-menu"
                role="menu"
                aria-label="Signature Creations pages"
                class="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-xl bg-surface-container-lowest border border-outline-variant shadow-md p-2 flex flex-col gap-1 z-50"
              >
                @for (sub of signatureSubLinks; track sub.path) {
                  <a
                    [routerLink]="sub.path"
                    role="menuitem"
                    routerLinkActive="bg-surface-container-low text-primary"
                    [routerLinkActiveOptions]="{ exact: true }"
                    (click)="closeAll()"
                    class="group flex items-start gap-gutter-sm p-3 rounded-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  >
                    <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <mat-icon class="text-title-md" aria-hidden="true">{{ sub.icon }}</mat-icon>
                    </span>
                    <span class="flex flex-col gap-0.5 min-w-0">
                      <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                        {{ sub.label }}
                      </span>
                      <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                        {{ sub.description }}
                      </span>
                    </span>
                  </a>
                }
              </div>
            }
          </div>

          <!-- Our Story Modern Dropdown -->
          <div class="relative">
            <button
              type="button"
              (click)="toggleStoryDropdown($event)"
              [attr.aria-expanded]="storyOpen()"
              aria-haspopup="menu"
              aria-controls="desktop-story-menu"
              class="inline-flex items-center gap-1 font-label text-label-lg hover:text-primary border-b-2 pb-gutter-xs whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm transition-colors duration-150 ease-out"
              [class]="
                isStoryActive()
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant border-transparent'
              "
            >
              <span>Our Story</span>
              <mat-icon class="text-body-md" aria-hidden="true">
                {{ storyOpen() ? 'expand_less' : 'expand_more' }}
              </mat-icon>
            </button>

            @if (storyOpen()) {
              <div
                id="desktop-story-menu"
                role="menu"
                aria-label="Our Story pages"
                class="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-xl bg-surface-container-lowest border border-outline-variant shadow-md p-2 flex flex-col gap-1 z-50"
              >
                @for (sub of storySubLinks; track sub.path) {
                  <a
                    [routerLink]="sub.path"
                    role="menuitem"
                    routerLinkActive="bg-surface-container-low text-primary"
                    [routerLinkActiveOptions]="{ paths: sub.path === '/our-story' ? 'exact' : 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
                    (click)="closeAll()"
                    class="group flex items-start gap-gutter-sm p-3 rounded-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  >
                    <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <mat-icon class="text-title-md" aria-hidden="true">{{ sub.icon }}</mat-icon>
                    </span>
                    <span class="flex flex-col gap-0.5 min-w-0">
                      <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                        {{ sub.label }}
                      </span>
                      <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                        {{ sub.description }}
                      </span>
                    </span>
                  </a>
                }
              </div>
            }
          </div>

          <!-- Visit Us Modern Dropdown -->
          <div class="relative">
            <button
              type="button"
              (click)="toggleVisitDropdown($event)"
              [attr.aria-expanded]="visitOpen()"
              aria-haspopup="menu"
              aria-controls="desktop-visit-menu"
              class="inline-flex items-center gap-1 font-label text-label-lg hover:text-primary border-b-2 pb-gutter-xs whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm transition-colors duration-150 ease-out"
              [class]="
                isVisitActive()
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant border-transparent'
              "
            >
              <span>Visit Us</span>
              <mat-icon class="text-body-md" aria-hidden="true">
                {{ visitOpen() ? 'expand_less' : 'expand_more' }}
              </mat-icon>
            </button>

            @if (visitOpen()) {
              <div
                id="desktop-visit-menu"
                role="menu"
                aria-label="Visit Us locations"
                class="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 rounded-xl bg-surface-container-lowest border border-outline-variant shadow-md p-2 flex flex-col gap-1 z-50"
              >
                @for (sub of visitSubLinks; track sub.path) {
                  <a
                    [routerLink]="sub.path"
                    role="menuitem"
                    routerLinkActive="bg-surface-container-low text-primary"
                    [routerLinkActiveOptions]="{ exact: true }"
                    (click)="closeAll()"
                    class="group flex items-start gap-gutter-sm p-3 rounded-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  >
                    <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <mat-icon class="text-title-md" aria-hidden="true">{{ sub.icon }}</mat-icon>
                    </span>
                    <span class="flex flex-col gap-0.5 min-w-0">
                      <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                        {{ sub.label }}
                      </span>
                      <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                        {{ sub.description }}
                      </span>
                    </span>
                  </a>
                }
              </div>
            }
          </div>

          <a
            routerLink="/contact"
            routerLinkActive="text-primary border-b-2 border-primary"
            (click)="closeAll()"
            class="font-label text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent pb-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-150 ease-out"
          >
            Contact
          </a>
        </nav>

        <!-- Header Actions -->
        <div class="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <a
            routerLink="/menu"
            (click)="closeAll()"
            class="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out"
          >
            <span class="font-label text-label-lg">Explore Menu</span>
          </a>

          <a
            routerLink="/menu"
            (click)="closeAll()"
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
          <nav aria-label="Mobile navigation" class="max-w-7xl mx-auto px-page-margin py-gutter-lg flex flex-col gap-gutter-sm">
            @for (item of primaryLinksBeforeSignature; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="text-primary font-semibold"
                [routerLinkActiveOptions]="{ exact: item.exact }"
                (click)="closeAll()"
                class="font-label text-label-lg text-on-surface-variant hover:text-primary py-2 transition-colors duration-150"
              >
                {{ item.label }}
              </a>
            }

            <!-- Mobile Signature Creations Group -->
            <div class="py-2 border-t border-outline-variant flex flex-col gap-2">
              <button
                type="button"
                (click)="toggleMobileSignature()"
                [attr.aria-expanded]="mobileSignatureOpen()"
                class="w-full flex items-center justify-between font-label text-label-lg py-1 transition-colors"
                [class]="isSignatureActive() ? 'text-primary font-semibold' : 'text-on-surface'"
              >
                <span>Signature Creations</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSignatureOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (mobileSignatureOpen()) {
                <div class="flex flex-col gap-2 pl-2">
                  @for (sub of signatureSubLinks; track sub.path) {
                    <a
                      [routerLink]="sub.path"
                      routerLinkActive="bg-surface-container-lowest border-primary text-primary"
                      [routerLinkActiveOptions]="{ exact: true }"
                      (click)="closeAll()"
                      class="flex items-start gap-gutter-sm p-3 rounded-lg border border-outline-variant/70 bg-surface-container-lowest/70 hover:bg-surface-container-lowest transition-colors"
                    >
                      <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        {{ sub.icon }}
                      </mat-icon>
                      <span class="flex flex-col">
                        <span class="font-headline text-title-sm text-on-surface">{{ sub.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ sub.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Mobile Our Story Group -->
            <div class="py-2 border-t border-outline-variant flex flex-col gap-2">
              <button
                type="button"
                (click)="toggleMobileStory()"
                [attr.aria-expanded]="mobileStoryOpen()"
                class="w-full flex items-center justify-between font-label text-label-lg py-1 transition-colors"
                [class]="isStoryActive() ? 'text-primary font-semibold' : 'text-on-surface'"
              >
                <span>Our Story</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileStoryOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (mobileStoryOpen()) {
                <div class="flex flex-col gap-2 pl-2">
                  @for (sub of storySubLinks; track sub.path) {
                    <a
                      [routerLink]="sub.path"
                      routerLinkActive="bg-surface-container-lowest border-primary text-primary"
                      [routerLinkActiveOptions]="{ paths: sub.path === '/our-story' ? 'exact' : 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
                      (click)="closeAll()"
                      class="flex items-start gap-gutter-sm p-3 rounded-lg border border-outline-variant/70 bg-surface-container-lowest/70 hover:bg-surface-container-lowest transition-colors"
                    >
                      <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        {{ sub.icon }}
                      </mat-icon>
                      <span class="flex flex-col">
                        <span class="font-headline text-title-sm text-on-surface">{{ sub.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ sub.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Mobile Visit Us Group -->
            <div class="py-2 border-y border-outline-variant flex flex-col gap-2">
              <button
                type="button"
                (click)="toggleMobileVisit()"
                [attr.aria-expanded]="mobileVisitOpen()"
                class="w-full flex items-center justify-between font-label text-label-lg py-1 transition-colors"
                [class]="isVisitActive() ? 'text-primary font-semibold' : 'text-on-surface'"
              >
                <span>Visit Us</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileVisitOpen() ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (mobileVisitOpen()) {
                <div class="flex flex-col gap-2 pl-2">
                  @for (sub of visitSubLinks; track sub.path) {
                    <a
                      [routerLink]="sub.path"
                      routerLinkActive="bg-surface-container-lowest border-primary text-primary"
                      [routerLinkActiveOptions]="{ exact: true }"
                      (click)="closeAll()"
                      class="flex items-start gap-gutter-sm p-3 rounded-lg border border-outline-variant/70 bg-surface-container-lowest/70 hover:bg-surface-container-lowest transition-colors"
                    >
                      <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        {{ sub.icon }}
                      </mat-icon>
                      <span class="flex flex-col">
                        <span class="font-headline text-title-sm text-on-surface">{{ sub.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ sub.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <a
              routerLink="/contact"
              routerLinkActive="text-primary font-semibold"
              (click)="closeAll()"
              class="font-label text-label-lg text-on-surface-variant hover:text-primary py-2 transition-colors duration-150"
            >
              Contact
            </a>

            <a
              routerLink="/menu"
              (click)="closeAll()"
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
  private readonly router = inject(Router);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  readonly menuOpen = signal(false);
  readonly signatureOpen = signal(false);
  readonly storyOpen = signal(false);
  readonly visitOpen = signal(false);
  readonly mobileSignatureOpen = signal(true);
  readonly mobileStoryOpen = signal(true);
  readonly mobileVisitOpen = signal(true);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    {initialValue: this.router.url},
  );

  readonly isSignatureActive = computed(() =>
    this.currentUrl().startsWith('/signature-creations'),
  );

  readonly isStoryActive = computed(
    () =>
      this.currentUrl().startsWith('/our-story') ||
      this.currentUrl().startsWith('/academy') ||
      this.currentUrl().startsWith('/blog'),
  );

  readonly isVisitActive = computed(() => this.currentUrl().startsWith('/visit-us'));

  readonly primaryLinksBeforeSignature: NavLinkItem[] = [
    {label: 'Home', path: '/', exact: true},
    {label: 'Menu', path: '/menu', exact: false},
  ];

  readonly signatureSubLinks: NavSubLink[] = [
    {
      label: 'Signature Creations',
      description: 'Layered botanical pours, zero-proof mocktails & seasonal calendar',
      path: '/signature-creations',
      icon: 'auto_awesome',
    },
    {
      label: '100 Signature Recipes',
      description: 'Measured single-serving prototypes across all 10 beverage & pastry categories',
      path: '/signature-creations/recipes',
      icon: 'menu_book',
    },
  ];

  readonly storySubLinks: NavSubLink[] = [
    {
      label: 'Our Story',
      description: 'Our ZOE + BREW philosophy, mission, and modern beverage destination vision',
      path: '/our-story',
      icon: 'auto_stories',
    },
    {
      label: 'ZoeBrew Academy',
      description: 'Learn the art of beverage craft across 10 masterclasses & live sensory lab',
      path: '/our-story/academy',
      icon: 'school',
    },
    {
      label: 'ZoeBrew Blog',
      description: 'Craft essays, botanical heritage, fermentation science & pairing guides',
      path: '/our-story/blog',
      icon: 'article',
    },
  ];

  readonly visitSubLinks: NavSubLink[] = [
    {
      label: 'Café',
      description: 'Sunlit flagship beverage house & hospitality experience',
      path: '/visit-us/cafe',
      icon: 'storefront',
    },
    {
      label: 'Walk-Up Kiosk',
      description: 'Cashierless self-service automated beverage kiosk',
      path: '/visit-us/walk-up',
      icon: 'touch_app',
    },
    {
      label: '24/7 Drive-Through',
      description: 'Compact drive-through automated beverage destinations',
      path: '/visit-us/kiosk',
      icon: 'directions_car',
    },
    {
      label: 'Autonomous 24/7 Café',
      description: 'Complete 24/7 automated café formats, brain & rollout vision',
      path: '/visit-us/autonomous-cafe',
      icon: 'smart_toy',
    },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  toggleSignatureDropdown(event: MouseEvent): void {
    event.stopPropagation();
    this.storyOpen.set(false);
    this.visitOpen.set(false);
    this.signatureOpen.update((open) => !open);
  }

  toggleStoryDropdown(event: MouseEvent): void {
    event.stopPropagation();
    this.signatureOpen.set(false);
    this.visitOpen.set(false);
    this.storyOpen.update((open) => !open);
  }

  toggleVisitDropdown(event: MouseEvent): void {
    event.stopPropagation();
    this.signatureOpen.set(false);
    this.storyOpen.set(false);
    this.visitOpen.update((open) => !open);
  }

  toggleMobileSignature(): void {
    this.mobileSignatureOpen.update((open) => !open);
  }

  toggleMobileStory(): void {
    this.mobileStoryOpen.update((open) => !open);
  }

  toggleMobileVisit(): void {
    this.mobileVisitOpen.update((open) => !open);
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.visitOpen() && !this.signatureOpen() && !this.storyOpen()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.visitOpen.set(false);
      this.signatureOpen.set(false);
      this.storyOpen.set(false);
    }
  }

  closeAll(): void {
    this.menuOpen.set(false);
    this.signatureOpen.set(false);
    this.storyOpen.set(false);
    this.visitOpen.set(false);
  }
}
