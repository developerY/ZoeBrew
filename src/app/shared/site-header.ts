import {ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal} from '@angular/core';
import {NavigationEnd, Router, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {filter, map, startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {GlobalSearchState} from './global-search-state';
import {
  CREATIONS_COLLECTION_LINKS,
  CREATIONS_PRIMARY_LINKS,
  MEGA_MENU_SPOTLIGHTS,
  MENU_CATEGORY_NAV_ITEMS,
  MENU_ONLY_CATEGORIES,
  MIXOLOGY_PRIMARY_LINKS,
  MegaMenuId,
  STORY_PRIMARY_LINKS,
  VISIT_PRIMARY_LINKS,
} from '../data/navigation-data';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block sticky top-0 z-40',
    '(document:keydown.escape)': 'closeAll()',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <header class="relative z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin h-16 sm:h-20 flex items-center justify-between gap-gutter-md">
        <!-- Zone 1: Brand Wordmark -->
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

        <!-- Zone 2: Desktop Architectural Primary Navigation -->
        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg h-full">
          <!-- Menu Mega-Menu Trigger -->
          <button
            type="button"
            (click)="toggleMegaMenu('menu', $event)"
            (mouseenter)="switchMegaMenuOnHover('menu')"
            [attr.aria-expanded]="activeMegaMenu() === 'menu'"
            aria-controls="mega-menu-panel"
            data-testid="nav-trigger-menu"
            class="inline-flex items-center gap-1 h-full border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              activeMegaMenu() === 'menu' || isMenuActive()
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            "
          >
            <span>Menu</span>
            <mat-icon class="text-body-md" aria-hidden="true">
              {{ activeMegaMenu() === 'menu' ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          <!-- Creations Mega-Menu Trigger -->
          <button
            type="button"
            (click)="toggleMegaMenu('creations', $event)"
            (mouseenter)="switchMegaMenuOnHover('creations')"
            [attr.aria-expanded]="activeMegaMenu() === 'creations'"
            aria-controls="mega-menu-panel"
            data-testid="nav-trigger-creations"
            class="inline-flex items-center gap-1 h-full border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              activeMegaMenu() === 'creations' || isCreationsActive()
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            "
          >
            <span>Creations</span>
            <mat-icon class="text-body-md" aria-hidden="true">
              {{ activeMegaMenu() === 'creations' ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          <!-- Mixology Mega-Menu Trigger -->
          <button
            type="button"
            (click)="toggleMegaMenu('mixology', $event)"
            (mouseenter)="switchMegaMenuOnHover('mixology')"
            [attr.aria-expanded]="activeMegaMenu() === 'mixology'"
            aria-controls="mega-menu-panel"
            data-testid="nav-trigger-mixology"
            class="inline-flex items-center gap-1 h-full border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              activeMegaMenu() === 'mixology' || isMixologyActive()
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            "
          >
            <span>Mixology</span>
            <mat-icon class="text-body-md" aria-hidden="true">
              {{ activeMegaMenu() === 'mixology' ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          <!-- Our Story Mega-Menu Trigger -->
          <button
            type="button"
            (click)="toggleMegaMenu('story', $event)"
            (mouseenter)="switchMegaMenuOnHover('story')"
            [attr.aria-expanded]="activeMegaMenu() === 'story'"
            aria-controls="mega-menu-panel"
            data-testid="nav-trigger-story"
            class="inline-flex items-center gap-1 h-full border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              activeMegaMenu() === 'story' || isStoryActive()
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            "
          >
            <span>Our Story</span>
            <mat-icon class="text-body-md" aria-hidden="true">
              {{ activeMegaMenu() === 'story' ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          <!-- Visit Us Mega-Menu Trigger -->
          <button
            type="button"
            (click)="toggleMegaMenu('visit', $event)"
            (mouseenter)="switchMegaMenuOnHover('visit')"
            [attr.aria-expanded]="activeMegaMenu() === 'visit'"
            aria-controls="mega-menu-panel"
            data-testid="nav-trigger-visit"
            class="inline-flex items-center gap-1 h-full border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              activeMegaMenu() === 'visit' || isVisitActive()
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            "
          >
            <span>Visit Us</span>
            <mat-icon class="text-body-md" aria-hidden="true">
              {{ activeMegaMenu() === 'visit' ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>
        </nav>

        <!-- Zone 3: Global Search Trigger, Primary CTA & Mobile Drawer Button -->
        <div class="flex items-center gap-2 sm:gap-gutter-sm shrink-0">
          <!-- Global ⌘K Search Button -->
          <button
            type="button"
            (click)="openSearch()"
            aria-label="Open global search (Command or Control K)"
            data-testid="header-search-trigger"
            class="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          >
            <mat-icon class="text-title-sm" aria-hidden="true">search</mat-icon>
            <span class="hidden md:inline font-body text-body-sm">Search</span>
            <kbd
              class="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded bg-surface border border-outline-variant font-label text-[11px] text-on-surface-variant leading-none"
            >
              ⌘K
            </kbd>
          </button>

          <!-- Primary CTA -->
          <a
            routerLink="/menu"
            (click)="closeAll()"
            class="hidden sm:inline-flex items-center justify-center gap-1.5 px-gutter-md lg:px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
          >
            <span class="font-label text-label-md">Explore Menu</span>
          </a>

          <!-- Mobile Slide-Over Drawer Button -->
          <button
            type="button"
            (click)="openMobileDrawer()"
            aria-label="Open navigation menu"
            [attr.aria-expanded]="mobileDrawerOpen()"
            aria-controls="mobile-slide-drawer"
            data-testid="mobile-drawer-trigger"
            class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 shrink-0"
          >
            <mat-icon class="text-title-lg" aria-hidden="true">menu</mat-icon>
          </button>
        </div>
      </div>

      <!-- Full-Width Architectural Desktop Mega-Menu Panel -->
      @if (activeMegaMenu(); as openMenu) {
        <button
          type="button"
          tabindex="-1"
          aria-label="Close navigation menu"
          (click)="closeAll()"
          class="hidden lg:block fixed inset-0 top-20 z-30 bg-on-surface/20 backdrop-blur-[1px] border-0 cursor-default"
        ></button>
        <div
          id="mega-menu-panel"
          role="region"
          [attr.aria-label]="megaMenuAriaLabel(openMenu)"
          data-testid="desktop-mega-menu"
          class="hidden lg:block absolute left-0 right-0 top-full bg-surface-container-lowest border-b border-outline-variant shadow-lg z-50"
        >
          <div class="max-w-7xl mx-auto px-page-margin py-gutter-xl">
            @switch (openMenu) {
              <!-- MENU MEGA-MENU -->
              @case ('menu') {
                <div class="grid grid-cols-12 gap-gutter-xl items-start">
                  <div class="col-span-8 flex flex-col gap-gutter-md">
                    <div class="flex items-baseline justify-between pb-gutter-sm border-b border-outline-variant">
                      <div class="flex flex-col gap-0.5">
                        <span class="font-label text-label-sm text-secondary uppercase">
                          Menu Directory · 9 Dedicated Categories
                        </span>
                        <span class="font-headline text-title-lg text-on-surface">
                          100% Non-Alcoholic, Handcrafted to Order
                        </span>
                      </div>
                      <a
                        routerLink="/menu"
                        (click)="closeAll()"
                        class="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline underline-offset-4 shrink-0"
                      >
                        <span>View All Offerings ({{ allMenuCount }})</span>
                        <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                      </a>
                    </div>

                    <div class="grid grid-cols-3 gap-x-gutter-md gap-y-2">
                      @for (cat of menuCategories; track cat.id) {
                        <a
                          [routerLink]="cat.path"
                          (click)="closeAll()"
                          class="group flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                        >
                          <span class="w-8 h-8 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <mat-icon class="text-body-lg" aria-hidden="true">{{ cat.icon }}</mat-icon>
                          </span>
                          <span class="flex flex-col min-w-0">
                            <span class="flex items-baseline justify-between gap-2">
                              <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors truncate">
                                {{ cat.label }}
                              </span>
                              <span class="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                                {{ cat.count }}
                              </span>
                            </span>
                            <span class="font-body text-label-sm text-on-surface-variant line-clamp-2 leading-snug">
                              {{ cat.description }}
                            </span>
                          </span>
                        </a>
                      }
                    </div>
                  </div>

                  <!-- Featured Beverage Dossier Spotlight -->
                  <div class="col-span-4 pl-gutter-lg border-l border-outline-variant">
                    @let spot = spotlights.menu;
                    <a
                      [routerLink]="spot.path"
                      (click)="closeAll()"
                      class="group flex flex-col gap-gutter-sm rounded-xl p-gutter-sm -m-gutter-sm hover:bg-surface-container-low/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                    >
                      <div class="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                        <img
                          [src]="spot.imageUrl"
                          [alt]="spot.imageAlt"
                          referrerpolicy="no-referrer"
                          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span class="font-label text-label-sm text-copper uppercase">{{ spot.eyebrow }}</span>
                      <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                        {{ spot.title }}
                      </span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ spot.description }}
                      </p>
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-primary font-semibold pt-1">
                        <span>{{ spot.ctaLabel }}</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </span>
                    </a>
                  </div>
                </div>
              }

              <!-- CREATIONS MEGA-MENU -->
              @case ('creations') {
                <div class="grid grid-cols-12 gap-gutter-xl items-start">
                  <div class="col-span-4 flex flex-col gap-gutter-sm">
                    <span class="font-label text-label-sm text-secondary uppercase pb-gutter-xs border-b border-outline-variant">
                      Signature Programs
                    </span>
                    @for (item of creationsPrimary; track item.path) {
                      <a
                        [routerLink]="item.path"
                        (click)="closeAll()"
                        class="group flex items-start gap-gutter-sm p-3 rounded-xl hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                      >
                        <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <mat-icon class="text-title-sm" aria-hidden="true">{{ item.icon }}</mat-icon>
                        </span>
                        <span class="flex flex-col gap-0.5 min-w-0">
                          <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                            {{ item.label }}
                          </span>
                          <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                            {{ item.description }}
                          </span>
                        </span>
                      </a>
                    }
                  </div>

                  <div class="col-span-4 flex flex-col gap-gutter-sm">
                    <span class="font-label text-label-sm text-secondary uppercase pb-gutter-xs border-b border-outline-variant">
                      Recipe Collections
                    </span>
                    <div class="flex flex-col gap-1">
                      @for (col of creationsCollections; track col.label) {
                        <a
                          [routerLink]="col.path"
                          [queryParams]="col.queryParams ?? null"
                          (click)="closeAll()"
                          class="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                        >
                          <span class="inline-flex items-center gap-2 min-w-0">
                            <mat-icon class="text-body-md text-primary shrink-0" aria-hidden="true">
                              {{ col.icon }}
                            </mat-icon>
                            <span class="font-headline text-title-sm text-on-surface group-hover:text-primary truncate">
                              {{ col.label }}
                            </span>
                          </span>
                          <span class="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                            {{ col.meta }}
                          </span>
                        </a>
                      }
                    </div>
                  </div>

                  <div class="col-span-4 pl-gutter-lg border-l border-outline-variant">
                    @let spot = spotlights.creations;
                    <a
                      [routerLink]="spot.path"
                      (click)="closeAll()"
                      class="group flex flex-col gap-gutter-sm rounded-xl p-gutter-sm -m-gutter-sm hover:bg-surface-container-low/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                    >
                      <div class="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                        <img
                          [src]="spot.imageUrl"
                          [alt]="spot.imageAlt"
                          referrerpolicy="no-referrer"
                          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span class="font-label text-label-sm text-copper uppercase">{{ spot.eyebrow }}</span>
                      <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                        {{ spot.title }}
                      </span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ spot.description }}
                      </p>
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-primary font-semibold pt-1">
                        <span>{{ spot.ctaLabel }}</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </span>
                    </a>
                  </div>
                </div>
              }

              <!-- MIXOLOGY MEGA-MENU (Academy, Sensory Lab, Glossary & Blog) -->
              @case ('mixology') {
                <div class="grid grid-cols-12 gap-gutter-xl items-start">
                  <div class="col-span-8 flex flex-col gap-gutter-md">
                    <div class="pb-gutter-sm border-b border-outline-variant flex items-baseline justify-between">
                      <span class="font-label text-label-sm text-secondary uppercase">
                        ZoeBrew Mixology · Academy, Sensory Lab, Glossary &amp; Blog
                      </span>
                      <a
                        routerLink="/our-story/academy/masterclasses/creative-coffee"
                        (click)="closeAll()"
                        class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline underline-offset-4"
                      >
                        <span>Start Masterclass 01</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </a>
                    </div>

                    <div class="grid grid-cols-2 gap-gutter-sm">
                      @for (item of mixologyPrimary; track item.path) {
                        <a
                          [routerLink]="item.path"
                          (click)="closeAll()"
                          class="group flex items-start gap-gutter-sm p-3.5 rounded-xl border border-transparent hover:border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                        >
                          <span class="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <mat-icon class="text-title-md" aria-hidden="true">{{ item.icon }}</mat-icon>
                          </span>
                          <span class="flex flex-col gap-0.5 min-w-0">
                            <span class="flex items-baseline justify-between gap-2">
                              <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                                {{ item.label }}
                              </span>
                              @if (item.meta) {
                                <span class="font-label text-label-sm text-on-surface-variant shrink-0">
                                  {{ item.meta }}
                                </span>
                              }
                            </span>
                            <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                              {{ item.description }}
                            </span>
                          </span>
                        </a>
                      }
                    </div>
                  </div>

                  <div class="col-span-4 pl-gutter-lg border-l border-outline-variant">
                    @let spot = spotlights.mixology;
                    <a
                      [routerLink]="spot.path"
                      (click)="closeAll()"
                      class="group flex flex-col gap-gutter-sm rounded-xl p-gutter-sm -m-gutter-sm hover:bg-surface-container-low/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                    >
                      <div class="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                        <img
                          [src]="spot.imageUrl"
                          [alt]="spot.imageAlt"
                          referrerpolicy="no-referrer"
                          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span class="font-label text-label-sm text-copper uppercase">{{ spot.eyebrow }}</span>
                      <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                        {{ spot.title }}
                      </span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug">
                        {{ spot.description }}
                      </p>
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-primary font-semibold pt-1">
                        <span>{{ spot.ctaLabel }}</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </span>
                    </a>
                  </div>
                </div>
              }

              <!-- OUR STORY & TECHNOLOGY MEGA-MENU -->
              @case ('story') {
                <div class="grid grid-cols-12 gap-gutter-xl items-start">
                  <div class="col-span-8 flex flex-col gap-gutter-md">
                    <div class="pb-gutter-sm border-b border-outline-variant flex items-baseline justify-between">
                      <span class="font-label text-label-sm text-secondary uppercase">
                        Brand Heritage &amp; Automated Café Pavilion Technology
                      </span>
                      <a
                        routerLink="/technology/economics"
                        (click)="closeAll()"
                        class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline underline-offset-4"
                      >
                        <span>Open Unit Economics Model</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </a>
                    </div>

                    <div class="grid grid-cols-2 gap-gutter-sm">
                      @for (item of storyPrimary; track item.path) {
                        <a
                          [routerLink]="item.path"
                          (click)="closeAll()"
                          class="group flex items-start gap-gutter-sm p-3 rounded-xl hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                        >
                          <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <mat-icon class="text-title-sm" aria-hidden="true">{{ item.icon }}</mat-icon>
                          </span>
                          <span class="flex flex-col gap-0.5 min-w-0">
                            <span class="flex items-baseline justify-between gap-2">
                              <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                                {{ item.label }}
                              </span>
                              @if (item.meta) {
                                <span class="font-label text-label-sm text-on-surface-variant shrink-0">
                                  {{ item.meta }}
                                </span>
                              }
                            </span>
                            <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                              {{ item.description }}
                            </span>
                          </span>
                        </a>
                      }
                    </div>
                  </div>

                  <div class="col-span-4 pl-gutter-lg border-l border-outline-variant">
                    @let spot = spotlights.story;
                    <a
                      [routerLink]="spot.path"
                      (click)="closeAll()"
                      class="group flex flex-col gap-gutter-sm rounded-xl p-gutter-sm -m-gutter-sm hover:bg-surface-container-low/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                    >
                      <div class="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                        <img
                          [src]="spot.imageUrl"
                          [alt]="spot.imageAlt"
                          referrerpolicy="no-referrer"
                          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span class="font-label text-label-sm text-copper uppercase">{{ spot.eyebrow }}</span>
                      <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                        {{ spot.title }}
                      </span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug">
                        {{ spot.description }}
                      </p>
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-primary font-semibold pt-1">
                        <span>{{ spot.ctaLabel }}</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </span>
                    </a>
                  </div>
                </div>
              }

              <!-- VISIT US MEGA-MENU -->
              @case ('visit') {
                <div class="grid grid-cols-12 gap-gutter-xl items-start">
                  <div class="col-span-8 flex flex-col gap-gutter-md">
                    <div class="pb-gutter-sm border-b border-outline-variant flex items-baseline justify-between">
                      <span class="font-label text-label-sm text-secondary uppercase">
                        Visit &amp; Connect With ZoeBrew
                      </span>
                      <a
                        routerLink="/contact"
                        (click)="closeAll()"
                        class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline underline-offset-4"
                      >
                        <span>Partner With ZoeBrew</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </a>
                    </div>

                    <div class="grid grid-cols-2 gap-gutter-sm">
                      @for (item of visitPrimary; track item.path) {
                        <a
                          [routerLink]="item.path"
                          (click)="closeAll()"
                          class="group flex items-start gap-gutter-sm p-3.5 rounded-xl border border-transparent hover:border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                        >
                          <span class="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <mat-icon class="text-title-md" aria-hidden="true">{{ item.icon }}</mat-icon>
                          </span>
                          <span class="flex flex-col gap-0.5 min-w-0">
                            <span class="flex items-baseline justify-between gap-2">
                              <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                                {{ item.label }}
                              </span>
                              @if (item.meta) {
                                <span class="font-label text-label-sm text-on-surface-variant shrink-0">
                                  {{ item.meta }}
                                </span>
                              }
                            </span>
                            <span class="font-body text-label-sm text-on-surface-variant leading-snug">
                              {{ item.description }}
                            </span>
                          </span>
                        </a>
                      }
                    </div>
                  </div>

                  <div class="col-span-4 pl-gutter-lg border-l border-outline-variant">
                    @let spot = spotlights.visit;
                    <a
                      [routerLink]="spot.path"
                      (click)="closeAll()"
                      class="group flex flex-col gap-gutter-sm rounded-xl p-gutter-sm -m-gutter-sm hover:bg-surface-container-low/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                    >
                      <div class="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-container">
                        <img
                          [src]="spot.imageUrl"
                          [alt]="spot.imageAlt"
                          referrerpolicy="no-referrer"
                          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span class="font-label text-label-sm text-copper uppercase">{{ spot.eyebrow }}</span>
                      <span class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                        {{ spot.title }}
                      </span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug">
                        {{ spot.description }}
                      </p>
                      <span class="inline-flex items-center gap-1 font-label text-label-sm text-primary font-semibold pt-1">
                        <span>{{ spot.ctaLabel }}</span>
                        <mat-icon class="text-body-sm" aria-hidden="true">arrow_forward</mat-icon>
                      </span>
                    </a>
                  </div>
                </div>
              }
            }
          </div>
        </div>
      }
    </header>

    <!-- Slide-Over Mobile Navigation Drawer -->
    @if (mobileDrawerOpen()) {
      <div
        id="mobile-slide-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        data-testid="mobile-slide-drawer"
        class="fixed inset-0 z-50 lg:hidden flex justify-end"
      >
        <!-- Backdrop Scrim -->
        <button
          type="button"
          tabindex="-1"
          aria-label="Close navigation menu"
          (click)="closeMobileDrawer()"
          class="absolute inset-0 bg-on-surface/50 backdrop-blur-[2px] border-0 cursor-default"
        ></button>

        <!-- Right-Aligned Slide-Over Sheet -->
        <div
          class="relative z-10 w-full max-w-sm h-full bg-surface-container-lowest border-l border-outline-variant shadow-xl flex flex-col"
        >
          <!-- Drawer Header -->
          <div class="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-sm shrink-0">
            <a
              routerLink="/"
              (click)="closeAll()"
              aria-label="ZoeBrew Home"
              class="inline-flex items-center"
            >
              <img
                src="/assets/zoebrew-logo.png"
                alt="ZoeBrew — Brewing Life."
                width="316"
                height="180"
                referrerpolicy="no-referrer"
                class="h-10 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              (click)="closeMobileDrawer()"
              aria-label="Close navigation menu"
              class="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-outline-variant bg-surface text-on-surface hover:border-primary hover:text-primary transition-colors"
            >
              <mat-icon class="text-title-md" aria-hidden="true">close</mat-icon>
            </button>
          </div>

          <!-- Search Launcher inside Drawer -->
          <div class="px-gutter-lg py-3 border-b border-outline-variant shrink-0">
            <button
              type="button"
              (click)="openSearchFromDrawer()"
              class="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-outline-variant bg-surface text-on-surface-variant hover:border-primary hover:text-primary transition-colors"
            >
              <span class="inline-flex items-center gap-2">
                <mat-icon class="text-title-sm" aria-hidden="true">search</mat-icon>
                <span class="font-body text-body-sm">Search menu, recipes, blog...</span>
              </span>
              <kbd class="px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant font-label text-[11px]">
                ⌘K
              </kbd>
            </button>
          </div>

          <!-- Scrollable Accordion Sections -->
          <nav aria-label="Mobile sections" class="flex-1 overflow-y-auto px-gutter-lg py-gutter-md flex flex-col divide-y divide-outline-variant">
            <a
              routerLink="/"
              (click)="closeAll()"
              class="py-3 font-headline text-title-md text-on-surface hover:text-primary flex items-center justify-between"
            >
              <span>Home</span>
              <mat-icon class="text-body-md text-on-surface-variant" aria-hidden="true">chevron_right</mat-icon>
            </a>

            <!-- Accordion: Menu -->
            <div class="py-1">
              <button
                type="button"
                (click)="toggleMobileSection('menu')"
                [attr.aria-expanded]="mobileSectionOpen() === 'menu'"
                class="w-full py-2.5 flex items-center justify-between font-headline text-title-md text-on-surface hover:text-primary"
              >
                <span>Menu</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSectionOpen() === 'menu' ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
              @if (mobileSectionOpen() === 'menu') {
                <div class="pb-3 pl-2 flex flex-col gap-1">
                  @for (cat of allMenuNavItems; track cat.id) {
                    <a
                      [routerLink]="cat.path"
                      (click)="closeAll()"
                      class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                    >
                      <span class="inline-flex items-center gap-2.5 min-w-0">
                        <mat-icon class="text-body-md text-primary shrink-0" aria-hidden="true">{{ cat.icon }}</mat-icon>
                        <span class="font-body text-body-sm font-medium text-on-surface truncate">{{ cat.label }}</span>
                      </span>
                      <span class="font-label text-label-sm tabular-nums">{{ cat.count }}</span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Accordion: Creations & Recipes -->
            <div class="py-1">
              <button
                type="button"
                (click)="toggleMobileSection('creations')"
                [attr.aria-expanded]="mobileSectionOpen() === 'creations'"
                class="w-full py-2.5 flex items-center justify-between font-headline text-title-md text-on-surface hover:text-primary"
              >
                <span>Creations &amp; Recipes</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSectionOpen() === 'creations' ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
              @if (mobileSectionOpen() === 'creations') {
                <div class="pb-3 pl-2 flex flex-col gap-1">
                  @for (item of creationsPrimary; track item.path) {
                    <a
                      [routerLink]="item.path"
                      (click)="closeAll()"
                      class="flex items-start gap-2.5 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
                    >
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">{{ item.icon }}</mat-icon>
                      <span class="flex flex-col">
                        <span class="font-body text-body-sm font-medium text-on-surface">{{ item.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ item.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Accordion: Mixology -->
            <div class="py-1">
              <button
                type="button"
                (click)="toggleMobileSection('mixology')"
                [attr.aria-expanded]="mobileSectionOpen() === 'mixology'"
                data-testid="mobile-accordion-mixology"
                class="w-full py-2.5 flex items-center justify-between font-headline text-title-md text-on-surface hover:text-primary"
              >
                <span>Mixology</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSectionOpen() === 'mixology' ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
              @if (mobileSectionOpen() === 'mixology') {
                <div class="pb-3 pl-2 flex flex-col gap-1">
                  @for (item of mixologyPrimary; track item.path) {
                    <a
                      [routerLink]="item.path"
                      (click)="closeAll()"
                      class="flex items-start gap-2.5 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
                    >
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">{{ item.icon }}</mat-icon>
                      <span class="flex flex-col">
                        <span class="font-body text-body-sm font-medium text-on-surface">{{ item.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ item.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Accordion: Our Story & Technology -->
            <div class="py-1">
              <button
                type="button"
                (click)="toggleMobileSection('story')"
                [attr.aria-expanded]="mobileSectionOpen() === 'story'"
                data-testid="mobile-accordion-story"
                class="w-full py-2.5 flex items-center justify-between font-headline text-title-md text-on-surface hover:text-primary"
              >
                <span>Our Story &amp; Technology</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSectionOpen() === 'story' ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
              @if (mobileSectionOpen() === 'story') {
                <div class="pb-3 pl-2 flex flex-col gap-1">
                  @for (item of storyPrimary; track item.path) {
                    <a
                      [routerLink]="item.path"
                      (click)="closeAll()"
                      class="flex items-start gap-2.5 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
                    >
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">{{ item.icon }}</mat-icon>
                      <span class="flex flex-col">
                        <span class="font-body text-body-sm font-medium text-on-surface">{{ item.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ item.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>

            <!-- Accordion: Visit Us -->
            <div class="py-1">
              <button
                type="button"
                (click)="toggleMobileSection('visit')"
                [attr.aria-expanded]="mobileSectionOpen() === 'visit'"
                class="w-full py-2.5 flex items-center justify-between font-headline text-title-md text-on-surface hover:text-primary"
              >
                <span>Visit Us</span>
                <mat-icon class="text-title-md text-on-surface-variant" aria-hidden="true">
                  {{ mobileSectionOpen() === 'visit' ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
              @if (mobileSectionOpen() === 'visit') {
                <div class="pb-3 pl-2 flex flex-col gap-1">
                  @for (item of visitPrimary; track item.path) {
                    <a
                      [routerLink]="item.path"
                      (click)="closeAll()"
                      class="flex items-start gap-2.5 px-3 py-2 rounded-lg hover:bg-surface-container-low transition-colors"
                    >
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">{{ item.icon }}</mat-icon>
                      <span class="flex flex-col">
                        <span class="font-body text-body-sm font-medium text-on-surface">{{ item.label }}</span>
                        <span class="font-body text-label-sm text-on-surface-variant">{{ item.description }}</span>
                      </span>
                    </a>
                  }
                </div>
              }
            </div>
          </nav>

          <!-- Drawer Sticky Footer CTA -->
          <div class="p-gutter-lg border-t border-outline-variant bg-surface-container-low/50 shrink-0">
            <a
              routerLink="/menu"
              (click)="closeAll()"
              class="w-full inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors"
            >
              <mat-icon class="text-body-lg" aria-hidden="true">restaurant_menu</mat-icon>
              <span class="font-label text-label-lg">Explore Complete Menu</span>
            </a>
          </div>
        </div>
      </div>
    }
  `,
})
export class SiteHeader {
  private readonly router = inject(Router);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly searchState = inject(GlobalSearchState);

  readonly activeMegaMenu = signal<MegaMenuId | null>(null);
  readonly mobileDrawerOpen = signal(false);
  readonly mobileSectionOpen = signal<MegaMenuId | null>('menu');

  readonly allMenuNavItems = MENU_CATEGORY_NAV_ITEMS;
  readonly menuCategories = MENU_ONLY_CATEGORIES;
  readonly allMenuCount = MENU_CATEGORY_NAV_ITEMS[0]?.count ?? 0;
  readonly creationsPrimary = CREATIONS_PRIMARY_LINKS;
  readonly creationsCollections = CREATIONS_COLLECTION_LINKS;
  readonly mixologyPrimary = MIXOLOGY_PRIMARY_LINKS;
  readonly storyPrimary = STORY_PRIMARY_LINKS;
  readonly visitPrimary = VISIT_PRIMARY_LINKS;
  readonly spotlights = MEGA_MENU_SPOTLIGHTS;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    {initialValue: this.router.url},
  );

  readonly isMenuActive = computed(() => this.currentUrl().startsWith('/menu'));
  readonly isCreationsActive = computed(() => this.currentUrl().startsWith('/signature-creations'));
  readonly isMixologyActive = computed(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0];
    return (
      path.startsWith('/our-story/academy') ||
      path.startsWith('/our-story/blog') ||
      path.startsWith('/mixology') ||
      path.startsWith('/academy') ||
      path.startsWith('/blog')
    );
  });
  readonly isStoryActive = computed(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0];
    return path === '/our-story' || path.startsWith('/technology');
  });
  readonly isVisitActive = computed(
    () => this.currentUrl().startsWith('/visit-us') || this.currentUrl().startsWith('/contact'),
  );

  megaMenuAriaLabel(menu: MegaMenuId): string {
    switch (menu) {
      case 'menu':
        return 'Menu categories mega-menu';
      case 'creations':
        return 'Signature Creations mega-menu';
      case 'mixology':
        return 'Mixology, Academy, Sensory Lab, Glossary and Blog mega-menu';
      case 'story':
        return 'Our Story and Pavilion Technology mega-menu';
      case 'visit':
        return 'Visit Us experiences mega-menu';
    }
  }

  toggleMegaMenu(menu: MegaMenuId, event: MouseEvent): void {
    event.stopPropagation();
    this.activeMegaMenu.update((current) => (current === menu ? null : menu));
  }

  switchMegaMenuOnHover(menu: MegaMenuId): void {
    if (this.activeMegaMenu() !== null && this.activeMegaMenu() !== menu) {
      this.activeMegaMenu.set(menu);
    }
  }

  openMobileDrawer(): void {
    this.activeMegaMenu.set(null);
    this.mobileDrawerOpen.set(true);
  }

  closeMobileDrawer(): void {
    this.mobileDrawerOpen.set(false);
  }

  toggleMobileSection(section: MegaMenuId): void {
    this.mobileSectionOpen.update((current) => (current === section ? null : section));
  }

  openSearch(): void {
    this.closeAll();
    this.searchState.open();
  }

  openSearchFromDrawer(): void {
    this.mobileDrawerOpen.set(false);
    this.searchState.open();
  }

  onDocumentClick(event: MouseEvent): void {
    if (this.activeMegaMenu() === null) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.activeMegaMenu.set(null);
    }
  }

  closeAll(): void {
    this.activeMegaMenu.set(null);
    this.mobileDrawerOpen.set(false);
  }
}
