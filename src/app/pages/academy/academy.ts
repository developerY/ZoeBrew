import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ACCENT_TEXT_CLASS, ZOEBREW_IMAGES} from '../../data/zoebrew-data';
import {
  ACADEMY_IMAGES,
  ACADEMY_OVERVIEW,
  CATEGORY_MASTERCLASSES,
  CRAFT_STUDIO_SPOTLIGHTS,
  FLAVOR_ARCHITECTURE,
  FOOD_SAFETY_RULES,
  HOSPITALITY_RULES,
  HOW_TO_USE_STEPS,
  PRECISION_TOOLS,
  QUALITY_DIMENSIONS,
  SENSORY_VOCABULARY,
  TASTING_SEQUENCE,
  TOOLKIT_GROUPS,
  getMasterclassById,
} from '../../data/academy-data';

type FoundationTabId = 'quality' | 'precision' | 'toolkit' | 'hospitality';

@Component({
  selector: 'app-academy',
  imports: [RouterLink, MatIconModule, EditorialImage, Breadcrumbs, AcademySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Editorial Hero -->
    <section class="bg-surface border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm flex flex-col gap-gutter-lg">
        <div class="flex flex-col gap-gutter-sm">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-academy-subnav />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div class="lg:col-span-5 flex flex-col justify-center gap-gutter-md">
            <span class="font-label text-label-md text-secondary uppercase">
              {{ overview.eyebrow }}
            </span>

            <div class="flex flex-col gap-2">
              <h1 class="font-headline text-display-md sm:text-display-lg text-primary text-balance leading-tight">
                {{ overview.title }}
              </h1>
              <p class="font-headline text-headline-sm text-on-surface text-balance">
                {{ overview.subtitle }}
              </p>
            </div>

            <p class="font-body text-body-lg text-on-surface-variant leading-relaxed text-pretty">
              {{ overview.lead }}
            </p>

            <!-- Unboxed Key Curriculum Scope -->
            <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-sm text-on-surface-variant pt-1">
              <span class="text-primary font-semibold tabular-nums">10 Masterclasses</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span class="tabular-nums">100 Recipe Coaching Maps</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Interactive Sensory Lab</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span class="tabular-nums">16 Verified Sources</span>
            </div>

            <div class="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <a
                routerLink="/our-story/academy/masterclasses/creative-coffee"
                class="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-sm" aria-hidden="true">school</mat-icon>
                <span class="font-label text-label-lg">Start Masterclass 01</span>
              </a>

              <a
                routerLink="/our-story/academy/sensory-lab"
                class="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full border border-outline bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-sm text-primary" aria-hidden="true">analytics</mat-icon>
                <span class="font-label text-label-lg">Open Sensory Lab</span>
              </a>
            </div>
          </div>

          <!-- Hero Bespoke Studio Photography -->
          <div class="lg:col-span-7 flex flex-col gap-2">
            <div class="aspect-[16/10] lg:aspect-auto lg:min-h-[430px] w-full flex-1 rounded-2xl overflow-hidden bg-surface-container shadow-md border border-outline-variant/60">
              <app-editorial-image
                [src]="academyImages.heroBaristaCraft"
                alt="ZoeBrew craftsperson pouring velvety microfoam beside precision scale, bamboo matcha whisk, and botanical infusion carafes"
                loading="eager"
              />
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 px-1 font-label text-label-sm text-on-surface-variant">
              <span>Pour Control · Precision Weighing · Ceremonial Whisking · Botanical Infusions</span>
              <span class="text-copper">ZoeBrew Craft Studio</span>
            </div>
          </div>
        </div>

        <!-- Section Jump Bar -->
        <nav
          aria-label="Academy curriculum sections"
          class="flex flex-wrap items-center gap-x-gutter-lg gap-y-2 pt-gutter-md border-t border-outline-variant"
        >
          <span class="font-label text-label-sm text-on-surface-variant uppercase">Explore</span>
          <a routerLink="/our-story/blog/complete-guide-zero-proof-mixology" class="font-label text-label-md text-rose hover:underline underline-offset-4 transition-colors">
            Start Here: Mixology 101 →
          </a>
          <a href="#foundations" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            I. Foundations
          </a>
          <a href="#masterclasses" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            II. 10 Category Masterclasses
          </a>
          <a href="#craft-gallery" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            Craft Studio Gallery
          </a>
          <a routerLink="/our-story/academy/sensory-lab" class="font-label text-label-md text-primary hover:underline underline-offset-4 transition-colors">
            III. Sensory Lab &amp; QC →
          </a>
          <a routerLink="/our-story/academy/glossary" class="font-label text-label-md text-primary hover:underline underline-offset-4 transition-colors">
            IV–V. Glossary &amp; Sources →
          </a>
        </nav>
      </div>
    </section>

    <!-- Flagship Beginner's Guide Spotlight -->
    <section aria-label="Start Here: Complete Guide to Zero-Proof Mixology" class="bg-surface border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin py-gutter-xl">
        <div class="rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <a
            routerLink="/our-story/blog/complete-guide-zero-proof-mixology"
            class="lg:col-span-5 block overflow-hidden bg-surface-container aspect-[16/10] lg:aspect-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <app-editorial-image
              [src]="mixologyGuideImage"
              alt="Velvety zero-proof botanical sour in a fluted coupe glass beside copper Japanese double jigger and shaking tin"
              imgClass="transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </a>
          <div class="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div class="flex flex-col gap-2">
              <div class="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm uppercase">
                <span class="text-rose font-semibold">Start Here · Flagship Beginner’s Guide</span>
                <span class="text-outline-variant" aria-hidden="true">·</span>
                <span class="text-on-surface-variant">10 Chapters · 18 min read</span>
              </div>
              <h2 class="font-display text-headline-md text-primary text-balance">
                The Complete Guide to Zero-Proof Mixology.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                New to beverage craft? Start with our complete beginner’s handbook—covering the 5-part punch blueprint, essential bar tools, ice dilution physics, shaking vs. stirring, velvety aquafaba dry-shaking, house syrups, the Three-Glass Balance Workshop, and three frameworks for inventing original drinks.
              </p>
            </div>
            <div class="pt-gutter-sm border-t border-outline-variant/70 flex flex-wrap items-center justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-on-surface-variant">
                Includes 2 Practice Foam Recipes · 8-Syrup Playbook · 3-Glass Palate Drill
              </span>
              <a
                routerLink="/our-story/blog/complete-guide-zero-proof-mixology"
                class="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
              >
                <mat-icon class="text-body-md" aria-hidden="true">menu_book</mat-icon>
                <span class="font-label text-label-md">Read the Complete Guide</span>
                <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Part I: Foundations of Exceptional Beverage Craft -->
    <section id="foundations" class="bg-surface-container-low border-b border-outline-variant scroll-mt-20">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-copper uppercase">
              Part I · Core Disciplines
            </span>
            <h2 class="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
              The Foundations of Exceptional Beverage Craft.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
              A visually impressive garnish never rescues an under-extracted espresso, over-steeped tea, or syrup-heavy mocktail. Master these seven universal standards first.
            </p>
          </div>

          <!-- Foundations Interactive Tabs -->
          <div
            role="tablist"
            aria-label="Foundations topics"
            class="flex flex-wrap items-center gap-2"
          >
            @for (tab of foundationTabs; track tab.id) {
              @let isActive = activeFoundationTab() === tab.id;
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="isActive"
                (click)="setFoundationTab(tab.id)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class.bg-primary]="isActive"
                [class.text-on-primary]="isActive"
                [class.border-primary]="isActive"
                [class.bg-surface-container-lowest]="!isActive"
                [class.text-on-surface-variant]="!isActive"
                [class.border-outline-variant]="!isActive"
                [class.hover:bg-surface]="!isActive"
              >
                <mat-icon class="text-body-md" aria-hidden="true">{{ tab.icon }}</mat-icon>
                <span>{{ tab.label }}</span>
              </button>
            }
          </div>
        </div>

        <!-- Foundations Tab Panels -->
        @switch (activeFoundationTab()) {
          @case ('quality') {
            <div class="flex flex-col gap-gutter-xl">
              <!-- Sensory Flight Hero + 7 Dimensions -->
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div class="lg:col-span-5 flex flex-col gap-gutter-md">
                  <div class="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/60 shadow-sm">
                    <app-editorial-image
                      [src]="academyImages.sensoryFlight"
                      alt="Sunlit ZoeBrew sensory tasting flight with matcha, ruby kombucha, cold brew, and yuzu spritz"
                    />
                  </div>
                  <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                    <span class="font-label text-label-sm text-primary uppercase">
                      6-Step Professional Tasting Sequence
                    </span>
                    <ol class="flex flex-col gap-2">
                      @for (step of tastingSequence; track $index; let idx = $index) {
                        <li class="flex items-start gap-2.5 font-body text-body-sm text-on-surface-variant leading-relaxed">
                          <span class="font-headline text-title-sm text-primary tabular-nums shrink-0">
                            0{{ idx + 1 }}
                          </span>
                          <span>{{ step }}</span>
                        </li>
                      }
                    </ol>
                  </div>
                </div>

                <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
                  <!-- 7 Quality Dimensions -->
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    @for (dim of qualityDimensions; track dim.number) {
                      <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                        <div class="flex items-center justify-between">
                          <span class="font-headline text-title-md text-on-surface">{{ dim.title }}</span>
                          <span class="font-label text-label-sm text-copper tabular-nums">{{ dim.number }}</span>
                        </div>
                        <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                          {{ dim.description }}
                        </p>
                      </div>
                    }
                  </div>
                </div>
              </div>

              <!-- 8-Dimension Sensory Vocabulary Table -->
              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
                <div class="px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      Shared Sensory Vocabulary Across All 10 Categories
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant">
                      Taste comparative samples at identical temperature and volume—never compare a fresh pour against melted ice.
                    </p>
                  </div>
                  <span class="font-label text-label-sm text-primary tabular-nums shrink-0">8 Core Dimensions</span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse">
                    <thead>
                      <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Dimension</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">What to Assess</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Useful Calibration Language</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (row of sensoryVocabulary; track row.dimension) {
                        <tr class="border-b border-outline-variant/60 last:border-b-0">
                          <td class="px-gutter-lg py-3 font-headline text-title-sm text-primary whitespace-nowrap">
                            {{ row.dimension }}
                          </td>
                          <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface">
                            {{ row.whatToAssess }}
                          </td>
                          <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface-variant">
                            {{ row.usefulLanguage }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          }

          @case ('precision') {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div class="lg:col-span-5 flex flex-col gap-gutter-md">
                <div class="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/60 shadow-sm">
                  <app-editorial-image
                    [src]="academyImages.espressoDial"
                    alt="Precision coffee scale measuring espresso extraction in grams and seconds"
                  />
                </div>
                <div class="rounded-2xl bg-primary text-on-primary p-gutter-lg flex flex-col gap-2">
                  <div class="inline-flex items-center gap-2">
                    <mat-icon class="text-title-md" aria-hidden="true">tune</mat-icon>
                    <span class="font-label text-label-sm uppercase opacity-90">The One-Variable Rule</span>
                  </div>
                  <p class="font-body text-body-sm sm:text-body-md leading-relaxed text-pretty">
                    If a drink tastes too sour, never add syrup, cut citrus, and swap teas at once. Adjust one controlled gram variable, re-taste, and log the exact yield.
                  </p>
                </div>
              </div>

              <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <h3 class="font-headline text-title-lg text-on-surface">
                    Precision: Measure in Grams &amp; Log Input + Yield
                  </h3>
                  <ul class="flex flex-col gap-2.5">
                    @for (tool of precisionTools; track $index) {
                      <li class="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant leading-relaxed">
                        <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                          check_circle_outline
                        </mat-icon>
                        <span>{{ tool }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="flex flex-col gap-gutter-sm">
                  <h3 class="font-headline text-title-lg text-on-surface">
                    8-Component Flavor Architecture
                  </h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    @for (part of flavorArchitecture; track part.name) {
                      <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                        <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                          {{ part.icon }}
                        </mat-icon>
                        <div class="flex flex-col gap-0.5">
                          <span class="font-headline text-title-sm text-on-surface">{{ part.name }}</span>
                          <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                            {{ part.role }}
                          </p>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          }

          @case ('toolkit') {
            <div class="flex flex-col gap-gutter-xl">
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
                @for (group of toolkitGroups; track group.title) {
                  <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                    <div class="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                      <span class="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center shrink-0">
                        <mat-icon class="text-title-md" aria-hidden="true">{{ group.icon }}</mat-icon>
                      </span>
                      <h3 class="font-headline text-title-md text-on-surface">{{ group.title }}</h3>
                    </div>
                    <ul class="flex flex-col gap-2.5">
                      @for (item of group.items; track $index) {
                        <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant leading-relaxed">
                          <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                            arrow_right_alt
                          </mat-icon>
                          <span>{{ item }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                }
              </div>

              <!-- Studio Tools Visual Strip -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                <figure class="flex flex-col gap-2">
                  <div class="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
                    <app-editorial-image
                      [src]="academyImages.matchaWhisk"
                      alt="Bamboo chasen whisk, brass mesh sifter, and stoneware chawan bowl"
                    />
                  </div>
                  <figcaption class="font-label text-label-sm text-on-surface-variant">
                    Bamboo Chasen &amp; Fine Brass Sifter · Matcha Precision
                  </figcaption>
                </figure>
                <figure class="flex flex-col gap-2">
                  <div class="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
                    <app-editorial-image
                      [src]="academyImages.mocktailCraft"
                      alt="Brushed copper cocktail shaker tins and fine-mesh double strainer"
                    />
                  </div>
                  <figcaption class="font-label text-label-sm text-on-surface-variant">
                    Copper Shaker Tins &amp; Double Strainer · Zero-Proof Mixology
                  </figcaption>
                </figure>
                <figure class="flex flex-col gap-2">
                  <div class="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
                    <app-editorial-image
                      [src]="academyImages.botanicalLab"
                      alt="Glass infusion carafes and culinary food-grade botanicals"
                    />
                  </div>
                  <figcaption class="font-label text-label-sm text-on-surface-variant">
                    Glass Infusion Vessels &amp; Culinary Botanicals · Cold-Safe Extraction
                  </figcaption>
                </figure>
              </div>
            </div>
          }

          @case ('hospitality') {
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div class="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                  <mat-icon class="text-title-lg text-primary" aria-hidden="true">volunteer_activism</mat-icon>
                  <h3 class="font-headline text-title-lg text-on-surface">Hospitality &amp; Honest Guest Guidance</h3>
                </div>
                <ul class="flex flex-col gap-3">
                  @for (rule of hospitalityRules; track $index) {
                    <li class="flex items-start gap-gutter-sm font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-1" aria-hidden="true">
                        check_circle_outline
                      </mat-icon>
                      <span>{{ rule }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div class="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                  <mat-icon class="text-title-lg text-rose" aria-hidden="true">health_and_safety</mat-icon>
                  <h3 class="font-headline text-title-lg text-on-surface">Food Safety Is Part of Craft</h3>
                </div>
                <ul class="flex flex-col gap-3">
                  @for (rule of foodSafetyRules; track $index) {
                    <li class="flex items-start gap-gutter-sm font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                      <mat-icon class="text-body-md text-rose shrink-0 mt-1" aria-hidden="true">
                        verified_user
                      </mat-icon>
                      <span>{{ rule }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          }
        }

        <!-- Collapsible How to Use the Academy & Production Log -->
        <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
          <button
            type="button"
            (click)="toggleHowToUse()"
            [attr.aria-expanded]="showHowToUse()"
            aria-controls="how-to-use-panel"
            class="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-surface-container-low/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div class="flex items-center gap-gutter-sm min-w-0">
              <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">menu_book</mat-icon>
              <div class="flex flex-col">
                <span class="font-headline text-title-md text-on-surface">
                  How to Use the Academy &amp; The Production Log Habit
                </span>
                <span class="font-label text-label-sm text-on-surface-variant">
                  7-step mastery cycle + training &amp; food-safety scope note
                </span>
              </div>
            </div>
            <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
              {{ showHowToUse() ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          @if (showHowToUse()) {
            <div id="how-to-use-panel" class="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-gutter-lg">
              <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                @for (step of howToUseSteps; track step.title; let idx = $index) {
                  <li class="rounded-xl bg-surface-container-low p-gutter-md flex flex-col gap-1">
                    <span class="font-label text-label-sm text-copper tabular-nums">Step 0{{ idx + 1 }}</span>
                    <span class="font-headline text-title-sm text-on-surface">{{ step.title }}</span>
                    <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                      {{ step.detail }}
                    </p>
                  </li>
                }
              </ol>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant/60">
                <p class="font-body text-body-sm text-on-surface leading-relaxed text-pretty">
                  {{ overview.productionLogHabit }}
                </p>
                <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                  {{ overview.safetyNote }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Part II: The 10 Category Masterclasses (Visual Editorial Grid) -->
    <section id="masterclasses" class="bg-surface border-b border-outline-variant scroll-mt-20">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-secondary uppercase">
              Part II · Ten Disciplines
            </span>
            <h2 class="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
              The 10 Category Masterclasses.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
              Every masterclass unites core beverage science, fault diagnosis, food pairings, hands-on drills, and a complete 10-recipe coaching map linked directly to ZoeBrew’s 100 Signature Recipes.
            </p>
          </div>
          <span class="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
            Select any card to study the full masterclass
          </span>
        </div>

        <!-- Balanced 2-Column Editorial Card Grid (5 crisp pairs, zero orphan card) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          @for (mc of masterclasses; track mc.id) {
            <article
              class="group rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <!-- Lush Photography Cover -->
              <a
                [routerLink]="['/our-story/academy/masterclasses', mc.id]"
                [attr.aria-label]="'Open Masterclass ' + mc.numberLabel + ': ' + mc.shortTitle"
                class="relative block aspect-[16/10] w-full bg-surface-container overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <app-editorial-image
                  [src]="mc.heroImageUrl"
                  [alt]="mc.heroImageAlt"
                  imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <!-- Card Editorial Body -->
              <div class="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                <div class="flex flex-col gap-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span
                      class="font-label text-label-sm uppercase tracking-wide"
                      [class]="accentClass[mc.accentTone]"
                    >
                      Masterclass {{ mc.numberLabel }} · {{ mc.shortTitle }}
                    </span>
                    <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                      10 Recipes Mapped
                    </span>
                  </div>

                  <h3 class="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors text-balance">
                    <a
                      [routerLink]="['/our-story/academy/masterclasses', mc.id]"
                      class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    >
                      {{ mc.title }}
                    </a>
                  </h3>

                  <p class="font-body text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed text-pretty">
                    {{ mc.standard }}
                  </p>
                </div>

                <!-- 3 Key Craft Highlights -->
                <ul class="flex flex-col gap-1.5 pt-gutter-xs border-t border-outline-variant/60">
                  @for (point of mc.keyHighlights; track $index) {
                    <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        check_circle_outline
                      </mat-icon>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>

                <!-- Thumbnail Trio + Open Action -->
                <div class="mt-auto pt-gutter-sm border-t border-outline-variant/60 flex items-center justify-between gap-gutter-md">
                  <div class="flex items-center gap-2" aria-hidden="true">
                    @for (thumb of mc.galleryImages; track thumb.url) {
                      <div class="w-11 h-9 rounded-lg overflow-hidden bg-surface-container border border-outline-variant/60 shrink-0">
                        <app-editorial-image [src]="thumb.url" [alt]="thumb.alt" />
                      </div>
                    }
                  </div>

                  <a
                    [routerLink]="['/our-story/academy/masterclasses', mc.id]"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label text-label-sm border border-outline-variant hover:border-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
                  >
                    <span>Open Masterclass</span>
                    <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                  </a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Visual Craft Studio Gallery Strip -->
    <section id="craft-gallery" class="bg-surface-container-low border-b border-outline-variant scroll-mt-20">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <div class="flex flex-col gap-gutter-xs max-w-2xl">
          <span class="font-label text-label-md text-copper uppercase">
            Craft In Focus · Visual Technique Atlas
          </span>
          <h2 class="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
            Inside the Beverage Craft Studio.
          </h2>
          <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
            Study the signature tactile moments that define world-class beverage execution—from bottomless espresso streams to fine jade microfoam and expressed citrus oils.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          @for (spot of craftSpotlights; track spot.id) {
            <a
              [routerLink]="['/our-story/academy/masterclasses', spot.linkedMasterclassId]"
              class="group text-left rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col hover:border-primary hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-all duration-200"
            >
              <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <app-editorial-image
                  [src]="spot.imageUrl"
                  [alt]="spot.imageAlt"
                  imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div class="p-gutter-md flex flex-col gap-1.5 flex-1">
                <span
                  class="font-label text-label-sm uppercase"
                  [class]="accentClass[spot.accentTone]"
                >
                  {{ spot.discipline }}
                </span>
                <h3 class="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                  {{ spot.title }}
                </h3>
                <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                  {{ spot.techniqueNote }}
                </p>
                <span class="mt-auto pt-2 font-label text-label-sm text-primary tabular-nums">
                  {{ spot.metricLabel }}
                </span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Dedicated Academy Destinations: Sensory Lab & Craft Glossary -->
    <section class="bg-surface">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-lg">
        <div class="flex flex-col gap-1 max-w-2xl">
          <span class="font-label text-label-md text-secondary uppercase">
            Parts III – V · Dedicated Academy Labs &amp; Reference
          </span>
          <h2 class="font-headline text-headline-md text-primary text-balance">
            Continue Into the Sensory Lab &amp; Craft Reference.
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <a
            routerLink="/our-story/academy/sensory-lab"
            class="group rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary p-gutter-xl flex flex-col justify-between gap-gutter-md transition-colors"
          >
            <div class="flex flex-col gap-gutter-sm">
              <span class="w-11 h-11 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                <mat-icon class="text-headline-sm" aria-hidden="true">analytics</mat-icon>
              </span>
              <span class="font-label text-label-sm text-secondary uppercase">Part III · Live Tools</span>
              <h3 class="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Sensory Lab, R&amp;D Method &amp; Daily QC
              </h3>
              <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                Evaluate drinks with the interactive 8-dimension sensory scorecard, follow our 8-stage
                R&amp;D workflow, explore the 30-day mastery plan, and run daily shift quality checks.
              </p>
            </div>
            <span class="inline-flex items-center gap-1.5 font-label text-label-md text-primary font-semibold">
              <span>Open Sensory Lab &amp; QC</span>
              <mat-icon class="text-body-md group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                arrow_forward
              </mat-icon>
            </span>
          </a>

          <a
            routerLink="/our-story/academy/glossary"
            class="group rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary p-gutter-xl flex flex-col justify-between gap-gutter-md transition-colors"
          >
            <div class="flex flex-col gap-gutter-sm">
              <span class="w-11 h-11 rounded-xl bg-surface-container text-primary flex items-center justify-center">
                <mat-icon class="text-headline-sm" aria-hidden="true">library_books</mat-icon>
              </span>
              <span class="font-label text-label-sm text-copper uppercase">Parts IV &amp; V · Reference</span>
              <h3 class="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Craft Glossary &amp; 16 Verified Sources
              </h3>
              <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
                Search professional beverage terminology from channeling to Brix and inspect the FDA
                Food Code, SCA, and university extension references behind our curriculum.
              </p>
            </div>
            <span class="inline-flex items-center gap-1.5 font-label text-label-md text-primary font-semibold">
              <span>Open Glossary &amp; Sources</span>
              <mat-icon class="text-body-md group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                arrow_forward
              </mat-icon>
            </span>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class Academy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Mixology', path: '/our-story/academy'},
    {label: 'ZoeBrew Academy'},
  ];

  readonly overview = ACADEMY_OVERVIEW;
  readonly academyImages = ACADEMY_IMAGES;
  readonly zoebrewImages = ZOEBREW_IMAGES;
  readonly mixologyGuideImage = ZOEBREW_IMAGES.blackberryLavenderSour;
  readonly accentClass = ACCENT_TEXT_CLASS;

  readonly howToUseSteps = HOW_TO_USE_STEPS;
  readonly qualityDimensions = QUALITY_DIMENSIONS;
  readonly sensoryVocabulary = SENSORY_VOCABULARY;
  readonly tastingSequence = TASTING_SEQUENCE;
  readonly precisionTools = PRECISION_TOOLS;
  readonly flavorArchitecture = FLAVOR_ARCHITECTURE;
  readonly toolkitGroups = TOOLKIT_GROUPS;
  readonly hospitalityRules = HOSPITALITY_RULES;
  readonly foodSafetyRules = FOOD_SAFETY_RULES;

  readonly masterclasses = CATEGORY_MASTERCLASSES;
  readonly craftSpotlights = CRAFT_STUDIO_SPOTLIGHTS;

  readonly foundationTabs: readonly {id: FoundationTabId; label: string; icon: string}[] = [
    {id: 'quality', label: 'Quality Standard & Tasting', icon: 'verified'},
    {id: 'precision', label: 'Precision & Flavor Architecture', icon: 'scale'},
    {id: 'toolkit', label: 'Essential Toolkit', icon: 'handyman'},
    {id: 'hospitality', label: 'Hospitality & Food Safety', icon: 'health_and_safety'},
  ];

  readonly activeFoundationTab = signal<FoundationTabId>('quality');
  readonly showHowToUse = signal(false);

  constructor() {
    // Seamlessly redirect legacy ?masterclass=id URLs to dedicated masterclass pages
    this.route.queryParamMap.subscribe((params) => {
      const fromQuery = params.get('masterclass');
      if (fromQuery && getMasterclassById(fromQuery)) {
        this.router.navigate(['/our-story/academy/masterclasses', fromQuery], {replaceUrl: true});
      }
    });
  }

  setFoundationTab(tab: FoundationTabId): void {
    this.activeFoundationTab.set(tab);
  }

  toggleHowToUse(): void {
    this.showHowToUse.update((v) => !v);
  }
}
