import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {toSignal} from '@angular/core/rxjs-interop';
import {startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {MasterclassDetailModal} from '../../shared/masterclass-detail-modal';
import {AcademyScorecard} from '../../shared/academy-scorecard';
import {StorySubnav} from '../../shared/story-subnav';
import {ACCENT_TEXT_CLASS, ZOEBREW_IMAGES} from '../../data/zoebrew-data';
import {
  ACADEMY_IMAGES,
  ACADEMY_OVERVIEW,
  ACADEMY_SOURCES,
  CATEGORY_MASTERCLASSES,
  CRAFT_STUDIO_SPOTLIGHTS,
  CategoryMasterclass,
  DEVELOPMENT_STAGES,
  EDITORIAL_POLICY_PILLARS,
  FLAVOR_ARCHITECTURE,
  FOOD_SAFETY_RULES,
  GLOSSARY_TERMS,
  HOSPITALITY_RULES,
  HOW_TO_USE_STEPS,
  KIOSK_REQUIREMENTS,
  KIOSK_TRANSLATION_ROWS,
  MASTER_PRINCIPLES,
  MASTERY_LEVELS,
  MasterclassId,
  PRECISION_TOOLS,
  QC_CHECKLIST_GROUPS,
  QUALITY_DIMENSIONS,
  RECIPE_CARD_STANDARD,
  SENSORY_VOCABULARY,
  TASTING_SEQUENCE,
  THIRTY_DAY_PROGRAMME,
  TOOLKIT_GROUPS,
  TROUBLESHOOTING_STEPS,
  filterGlossaryTerms,
  getAdjacentMasterclass,
  getChecklistProgress,
  getMasterclassById,
  toggleChecklistItem,
} from '../../data/academy-data';

type FoundationTabId = 'quality' | 'precision' | 'toolkit' | 'hospitality';
type MasteryTabId = 'scorecard' | 'troubleshooting' | 'progression' | 'kiosk' | 'checklist';

@Component({
  selector: 'app-academy',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatIconModule,
    EditorialImage,
    MasterclassDetailModal,
    AcademyScorecard,
    StorySubnav,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Editorial Hero -->
    <section class="bg-surface border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <div>
          <app-story-subnav />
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
              <button
                type="button"
                (click)="openMasterclass('creative-coffee')"
                class="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-sm" aria-hidden="true">school</mat-icon>
                <span class="font-label text-label-lg">Start Masterclass 01</span>
              </button>

              <a
                routerLink="/signature-creations/recipes"
                class="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full border border-outline bg-surface-container-lowest text-on-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-sm text-primary" aria-hidden="true">menu_book</mat-icon>
                <span class="font-label text-label-lg">100 Signature Recipes</span>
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
          <span class="font-label text-label-sm text-on-surface-variant uppercase">Jump to</span>
          <a href="#foundations" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            I. Foundations
          </a>
          <a href="#masterclasses" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            II. 10 Category Masterclasses
          </a>
          <a href="#craft-gallery" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            Craft Studio Gallery
          </a>
          <a href="#mastery" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            III. Mastery &amp; Sensory Lab
          </a>
          <a href="#glossary" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
            IV–V. Glossary &amp; Sources
          </a>
        </nav>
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
              <button
                type="button"
                (click)="openMasterclass(mc.id)"
                [attr.aria-label]="'Open Masterclass ' + mc.numberLabel + ': ' + mc.shortTitle"
                class="relative aspect-[16/10] w-full bg-surface-container overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <app-editorial-image
                  [src]="mc.heroImageUrl"
                  [alt]="mc.heroImageAlt"
                  imgClass="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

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
                    <button
                      type="button"
                      (click)="openMasterclass(mc.id)"
                      class="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    >
                      {{ mc.title }}
                    </button>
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

                  <button
                    type="button"
                    (click)="openMasterclass(mc.id)"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-label text-label-sm border border-outline-variant hover:border-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
                  >
                    <span>Open Masterclass</span>
                    <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                  </button>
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
            <button
              type="button"
              (click)="openMasterclass(spot.linkedMasterclassId)"
              class="group text-left rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-shadow duration-200"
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
            </button>
          }
        </div>
      </div>
    </section>

    <!-- Part III: Professional Mastery Across All Categories -->
    <section id="mastery" class="bg-surface border-b border-outline-variant scroll-mt-20">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <div class="flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-secondary uppercase">
              Part III · Professional Mastery &amp; Operations
            </span>
            <h2 class="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
              Sensory Lab, R&amp;D Method &amp; 30-Day Mastery.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant leading-relaxed text-pretty">
              Turn personal skill into repeatable house excellence across café bars and automated kiosks using ZoeBrew’s live sensory scorecard, development pipeline, and daily QC checklists.
            </p>
          </div>

          <!-- Mastery Interactive Tabs -->
          <div
            role="tablist"
            aria-label="Professional mastery tools"
            class="flex flex-wrap items-center gap-2"
          >
            @for (tab of masteryTabs; track tab.id) {
              @let isSelected = activeMasteryTab() === tab.id;
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="isSelected"
                (click)="setMasteryTab(tab.id)"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class.bg-primary]="isSelected"
                [class.text-on-primary]="isSelected"
                [class.border-primary]="isSelected"
                [class.bg-surface-container-lowest]="!isSelected"
                [class.text-on-surface-variant]="!isSelected"
                [class.border-outline-variant]="!isSelected"
                [class.hover:bg-surface-container-low]="!isSelected"
              >
                <mat-icon class="text-body-md" aria-hidden="true">{{ tab.icon }}</mat-icon>
                <span>{{ tab.label }}</span>
              </button>
            }
          </div>
        </div>

        @switch (activeMasteryTab()) {
          @case ('scorecard') {
            <app-academy-scorecard />
          }

          @case ('troubleshooting') {
            <div class="flex flex-col gap-gutter-xl">
              <!-- 7-Step Universal Troubleshooting -->
              <div class="flex flex-col gap-gutter-md">
                <h3 class="font-headline text-title-lg text-on-surface">
                  The 7-Step Universal Troubleshooting Sequence
                </h3>
                <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                  @for (step of troubleshootingSteps; track step.title; let idx = $index) {
                    <li class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                      <span class="font-headline text-title-md text-primary tabular-nums">0{{ idx + 1 }}</span>
                      <span class="font-headline text-title-sm text-on-surface">{{ step.title }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ step.detail }}
                      </p>
                    </li>
                  }
                </ol>
              </div>

              <!-- 8-Stage Beverage Development Pipeline -->
              <div class="flex flex-col gap-gutter-md">
                <h3 class="font-headline text-title-lg text-on-surface">
                  8-Stage Beverage Development Method
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                  @for (stage of developmentStages; track stage.stageNumber) {
                    <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                      <span class="font-label text-label-sm text-copper uppercase tabular-nums">
                        Stage {{ stage.stageNumber }}
                      </span>
                      <span class="font-headline text-title-sm text-on-surface">{{ stage.title }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ stage.description }}
                      </p>
                    </div>
                  }
                </div>
              </div>

              <!-- Recipe Card Standard -->
              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div class="flex items-center gap-gutter-sm">
                  <mat-icon class="text-title-md text-primary" aria-hidden="true">fact_check</mat-icon>
                  <h3 class="font-headline text-title-lg text-on-surface">
                    The ZoeBrew Production Recipe Card Standard
                  </h3>
                </div>
                <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-2.5">
                  @for (spec of recipeCardStandard; track $index) {
                    <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        check_circle_outline
                      </mat-icon>
                      <span>{{ spec }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          }

          @case ('progression') {
            <div class="flex flex-col gap-gutter-xl">
              <!-- 5 Competency Levels -->
              <div class="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
                @for (lvl of masteryLevels; track lvl.level) {
                  <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                    <span class="font-label text-label-sm text-copper uppercase">{{ lvl.level }}</span>
                    <h3 class="font-headline text-title-md text-primary">{{ lvl.title }}</h3>
                    <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                      {{ lvl.description }}
                    </p>
                  </div>
                }
              </div>

              <!-- 30-Day Skills Programme -->
              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
                <div class="px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      30-Day Skills Programme
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant">
                      Internal ZoeBrew competency roadmap from Day 1 hygiene calibration to integrated multi-station mastery.
                    </p>
                  </div>
                  <span class="font-label text-label-sm text-primary tabular-nums shrink-0">10 Training Blocks</span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse">
                    <thead>
                      <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Period</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Curriculum Focus</th>
                        <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Practical Pass Outcome</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (block of thirtyDayProgramme; track block.period) {
                        <tr class="border-b border-outline-variant/60 last:border-b-0">
                          <td class="px-gutter-lg py-3 font-label text-label-md text-primary font-semibold whitespace-nowrap tabular-nums">
                            {{ block.period }}
                          </td>
                          <td class="px-gutter-lg py-3 font-body text-body-sm font-medium text-on-surface">
                            {{ block.focus }}
                          </td>
                          <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface-variant">
                            {{ block.outcome }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          }

          @case ('kiosk') {
            <div class="flex flex-col gap-gutter-xl">
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div class="lg:col-span-5 flex flex-col gap-gutter-md">
                  <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/60">
                    <app-editorial-image
                      src="/src/assets/images/kiosk_automation_interior_1797968746757.jpg"
                      alt="Precision beverage craft translated into automated ZoeBrew kiosk parameters"
                    />
                  </div>
                  <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                    <h3 class="font-headline text-title-md text-on-surface">
                      Kiosk-Specific Governance
                    </h3>
                    <ul class="flex flex-col gap-2">
                      @for (req of kioskRequirements; track $index) {
                        <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant leading-relaxed">
                          <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                            precision_manufacturing
                          </mat-icon>
                          <span>{{ req }}</span>
                        </li>
                      }
                    </ul>
                    <a
                      routerLink="/visit-us/autonomous-cafe"
                      class="inline-flex items-center gap-1.5 pt-2 font-label text-label-sm text-primary hover:underline w-fit"
                    >
                      <span>Explore the Autonomous 24/7 Café Architecture</span>
                      <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                    </a>
                  </div>
                </div>

                <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
                  <div class="px-gutter-lg py-gutter-md border-b border-outline-variant">
                    <h3 class="font-headline text-title-lg text-on-surface">
                      Human Craft Skill → Automated Kiosk Parameter
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant">
                      Machines can repeat a flawed recipe with 100% precision—scheduled human sensory audits remain mandatory.
                    </p>
                  </div>
                  <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                      <thead>
                        <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                          <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Human Craft Skill</th>
                          <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Automated Kiosk Equivalent</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (row of kioskRows; track row.humanSkill) {
                          <tr class="border-b border-outline-variant/60 last:border-b-0">
                            <td class="px-gutter-lg py-3 font-body text-body-sm font-semibold text-on-surface">
                              {{ row.humanSkill }}
                            </td>
                            <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface-variant">
                              {{ row.kioskEquivalent }}
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          }

          @case ('checklist') {
            <div class="flex flex-col gap-gutter-xl">
              <!-- Live QC Progress Bar -->
              <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div class="flex flex-col gap-1 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-headline text-title-md text-on-surface">
                      Interactive Daily Quality-Control Checklist
                    </span>
                    <span class="font-label text-label-md text-primary font-semibold tabular-nums">
                      {{ checklistProgress().completed }} / {{ checklistProgress().total }} checks completed ({{ checklistProgress().percent }}%)
                    </span>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      class="h-full bg-primary transition-all duration-200"
                      [style.width.%]="checklistProgress().percent"
                    ></div>
                  </div>
                </div>
                <button
                  type="button"
                  (click)="resetChecklist()"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label text-label-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
                >
                  <mat-icon class="text-body-md" aria-hidden="true">refresh</mat-icon>
                  <span>Reset Checks</span>
                </button>
              </div>

              <!-- 3 Interactive Shift Checklist Columns -->
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
                @for (group of qcGroups; track group.id) {
                  <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                    <div class="flex items-center gap-2 pb-gutter-sm border-b border-outline-variant">
                      <mat-icon class="text-title-md text-primary" aria-hidden="true">{{ group.icon }}</mat-icon>
                      <h3 class="font-headline text-title-md text-on-surface">{{ group.title }}</h3>
                    </div>

                    <div class="flex flex-col gap-2">
                      @for (item of group.items; track item.id) {
                        @let isChecked = checkedQcIds().has(item.id);
                        <button
                          type="button"
                          role="checkbox"
                          [attr.aria-checked]="isChecked"
                          (click)="toggleQc(item.id)"
                          class="w-full text-left p-2.5 rounded-xl border flex items-start gap-2.5 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                          [class.bg-surface-container-low]="isChecked"
                          [class.border-primary/40]="isChecked"
                          [class.bg-surface]="!isChecked"
                          [class.border-outline-variant/60]="!isChecked"
                          [class.hover:bg-surface-container-low/60]="!isChecked"
                        >
                          <mat-icon
                            class="text-title-sm shrink-0 mt-0.5"
                            [class.text-primary]="isChecked"
                            [class.text-outline]="!isChecked"
                            aria-hidden="true"
                          >
                            {{ isChecked ? 'check_box' : 'check_box_outline_blank' }}
                          </mat-icon>
                          <span
                            class="font-body text-body-sm leading-snug text-pretty"
                            [class.line-through]="isChecked"
                            [class.text-on-surface-variant]="isChecked"
                            [class.text-on-surface]="!isChecked"
                          >
                            {{ item.text }}
                          </span>
                        </button>
                      }
                    </div>
                  </div>
                }
              </div>

              <!-- 10 ZoeBrew Master Principles -->
              <div class="flex flex-col gap-gutter-md pt-gutter-sm">
                <h3 class="font-headline text-title-lg text-on-surface">
                  The 10 ZoeBrew Master Principles
                </h3>
                <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
                  @for (principle of masterPrinciples; track principle.title; let idx = $index) {
                    <li class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                      <span class="font-label text-label-sm text-copper tabular-nums">
                        {{ idx + 1 < 10 ? '0' + (idx + 1) : idx + 1 }}
                      </span>
                      <span class="font-headline text-title-sm text-on-surface">{{ principle.title }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ principle.detail }}
                      </p>
                    </li>
                  }
                </ol>
              </div>
            </div>
          }
        }
      </div>
    </section>

    <!-- Parts IV & V: Searchable Glossary + Verified Sources & Editorial Policy -->
    <section id="glossary" class="bg-surface-container-low scroll-mt-20">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-md flex flex-col gap-gutter-xl">
        <!-- Part IV: Searchable Glossary -->
        <div class="flex flex-col gap-gutter-lg">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-copper uppercase">
                Part IV · Shared Language
              </span>
              <h2 class="font-headline text-headline-md sm:text-headline-lg text-primary text-balance">
                Glossary of Professional Terms.
              </h2>
            </div>

            <div class="flex items-center gap-gutter-sm w-full md:w-96">
              <div class="relative flex-1">
                <label for="glossary-search" class="sr-only">Search beverage craft glossary</label>
                <mat-icon
                  class="text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </mat-icon>
                <input
                  id="glossary-search"
                  type="search"
                  [formControl]="glossarySearchControl"
                  placeholder="Search terms (e.g., microfoam, TDS, channeling)..."
                  class="w-full pl-11 pr-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                />
              </div>
              @if (glossaryQuery().trim().length > 0) {
                <button
                  type="button"
                  (click)="clearGlossarySearch()"
                  class="px-3.5 py-2 rounded-full border border-outline-variant bg-surface-container-lowest font-label text-label-sm text-on-surface-variant hover:text-on-surface shrink-0"
                >
                  Clear
                </button>
              }
            </div>
          </div>

          <p class="font-label text-label-sm text-on-surface-variant tabular-nums">
            Showing {{ filteredGlossary().length }} of {{ totalGlossaryTerms }} professional terms
          </p>

          @if (filteredGlossary().length > 0) {
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              @for (item of filteredGlossary(); track item.term) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1">
                  <h3 class="font-headline text-title-sm text-primary">{{ item.term }}</h3>
                  <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                    {{ item.meaning }}
                  </p>
                </div>
              }
            </div>
          } @else {
            <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-2">
              <mat-icon class="text-headline-md text-on-surface-variant" aria-hidden="true">search_off</mat-icon>
              <p class="font-headline text-title-md text-on-surface">
                No glossary terms match “{{ glossaryQuery() }}”
              </p>
              <button
                type="button"
                (click)="clearGlossarySearch()"
                class="mt-1 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm"
              >
                Show All {{ totalGlossaryTerms }} Terms
              </button>
            </div>
          }
        </div>

        <!-- Part V: Collapsible Verified Sources & Editorial Validation Policy -->
        <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
          <button
            type="button"
            (click)="toggleSources()"
            [attr.aria-expanded]="showSources()"
            aria-controls="academy-sources-panel"
            class="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-surface-container-low/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div class="flex items-center gap-gutter-sm min-w-0">
              <mat-icon class="text-title-md text-primary shrink-0" aria-hidden="true">library_books</mat-icon>
              <div class="flex flex-col">
                <span class="font-headline text-title-md text-on-surface">
                  Part V · Verified Sources (16 References) &amp; Editorial Validation Policy
                </span>
                <span class="font-label text-label-sm text-on-surface-variant">
                  FDA Food Code, Specialty Coffee Association, University Extensions &amp; Beverage Standards
                </span>
              </div>
            </div>
            <mat-icon class="text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
              {{ showSources() ? 'expand_less' : 'expand_more' }}
            </mat-icon>
          </button>

          @if (showSources()) {
            <div id="academy-sources-panel" class="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-outline-variant/60 flex flex-col gap-gutter-lg">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                @for (src of sources; track src.id) {
                  <a
                    [href]="src.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group rounded-xl bg-surface-container-low border border-outline-variant/70 p-gutter-md flex items-start justify-between gap-gutter-sm hover:border-primary transition-colors"
                  >
                    <div class="flex flex-col gap-1 min-w-0">
                      <div class="flex items-center gap-2">
                        <span class="font-label text-label-sm text-copper font-semibold tabular-nums">
                          [{{ src.id }}]
                        </span>
                        <span class="font-headline text-title-sm text-on-surface group-hover:text-primary transition-colors">
                          {{ src.title }}
                        </span>
                      </div>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ src.description }}
                      </p>
                    </div>
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      open_in_new
                    </mat-icon>
                  </a>
                }
              </div>

              <!-- Editorial Policy -->
              <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-md">
                <h3 class="font-headline text-title-md text-on-surface">
                  Editorial &amp; Validation Policy for ZoeBrew.com
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                  @for (pillar of editorialPillars; track pillar.title) {
                    <div class="rounded-xl bg-surface-container-low p-gutter-md flex flex-col gap-1">
                      <span class="font-headline text-title-sm text-primary">{{ pillar.title }}</span>
                      <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                        {{ pillar.detail }}
                      </p>
                    </div>
                  }
                </div>
                <p class="font-label text-label-sm text-on-surface-variant">
                  {{ overview.safetyNote }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Masterclass Detail Modal -->
    @if (selectedMasterclass(); as mc) {
      <app-masterclass-detail-modal
        [masterclass]="mc"
        [hasPrevious]="hasPreviousMasterclass()"
        [hasNext]="hasNextMasterclass()"
        (closed)="closeMasterclass()"
        (navigate)="navigateMasterclass($event)"
      />
    }
  `,
})
export class Academy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly overview = ACADEMY_OVERVIEW;
  readonly academyImages = ACADEMY_IMAGES;
  readonly zoebrewImages = ZOEBREW_IMAGES;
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

  readonly troubleshootingSteps = TROUBLESHOOTING_STEPS;
  readonly developmentStages = DEVELOPMENT_STAGES;
  readonly recipeCardStandard = RECIPE_CARD_STANDARD;
  readonly masteryLevels = MASTERY_LEVELS;
  readonly thirtyDayProgramme = THIRTY_DAY_PROGRAMME;
  readonly kioskRows = KIOSK_TRANSLATION_ROWS;
  readonly kioskRequirements = KIOSK_REQUIREMENTS;
  readonly qcGroups = QC_CHECKLIST_GROUPS;
  readonly masterPrinciples = MASTER_PRINCIPLES;

  readonly sources = ACADEMY_SOURCES;
  readonly editorialPillars = EDITORIAL_POLICY_PILLARS;
  readonly totalGlossaryTerms = GLOSSARY_TERMS.length;

  readonly foundationTabs: readonly {id: FoundationTabId; label: string; icon: string}[] = [
    {id: 'quality', label: 'Quality Standard & Tasting', icon: 'verified'},
    {id: 'precision', label: 'Precision & Flavor Architecture', icon: 'scale'},
    {id: 'toolkit', label: 'Essential Toolkit', icon: 'handyman'},
    {id: 'hospitality', label: 'Hospitality & Food Safety', icon: 'health_and_safety'},
  ];

  readonly masteryTabs: readonly {id: MasteryTabId; label: string; icon: string}[] = [
    {id: 'scorecard', label: 'Interactive Sensory Scorecard', icon: 'analytics'},
    {id: 'troubleshooting', label: 'Troubleshooting & 8-Stage R&D', icon: 'build'},
    {id: 'progression', label: '5 Mastery Levels & 30-Day Plan', icon: 'trending_up'},
    {id: 'kiosk', label: 'Automated Kiosk Translation', icon: 'precision_manufacturing'},
    {id: 'checklist', label: 'Daily QC Checklist & Principles', icon: 'checklist'},
  ];

  readonly activeFoundationTab = signal<FoundationTabId>('quality');
  readonly activeMasteryTab = signal<MasteryTabId>('scorecard');
  readonly showHowToUse = signal(false);
  readonly showSources = signal(false);
  readonly checkedQcIds = signal<Set<string>>(new Set());

  readonly glossarySearchControl = new FormControl('', {nonNullable: true});
  readonly glossaryQuery = toSignal(
    this.glossarySearchControl.valueChanges.pipe(startWith('')),
    {initialValue: ''},
  );

  readonly filteredGlossary = computed(() =>
    filterGlossaryTerms(GLOSSARY_TERMS, this.glossaryQuery()),
  );

  readonly checklistProgress = computed(() => getChecklistProgress(this.checkedQcIds()));

  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  readonly selectedMasterclassId = signal<MasterclassId | null>(null);

  readonly selectedMasterclass = computed<CategoryMasterclass | null>(() => {
    const explicit = this.selectedMasterclassId();
    if (explicit) {
      return getMasterclassById(explicit);
    }
    const fromQuery = this.queryParams().get('masterclass');
    return getMasterclassById(fromQuery);
  });

  readonly hasPreviousMasterclass = computed(() => {
    const mc = this.selectedMasterclass();
    return mc ? getAdjacentMasterclass(mc.id, 'prev') !== null : false;
  });

  readonly hasNextMasterclass = computed(() => {
    const mc = this.selectedMasterclass();
    return mc ? getAdjacentMasterclass(mc.id, 'next') !== null : false;
  });

  setFoundationTab(tab: FoundationTabId): void {
    this.activeFoundationTab.set(tab);
  }

  setMasteryTab(tab: MasteryTabId): void {
    this.activeMasteryTab.set(tab);
  }

  toggleHowToUse(): void {
    this.showHowToUse.update((v) => !v);
  }

  toggleSources(): void {
    this.showSources.update((v) => !v);
  }

  toggleQc(itemId: string): void {
    this.checkedQcIds.update((prev) => toggleChecklistItem(prev, itemId));
  }

  resetChecklist(): void {
    this.checkedQcIds.set(new Set());
  }

  clearGlossarySearch(): void {
    this.glossarySearchControl.setValue('');
  }

  openMasterclass(id: MasterclassId): void {
    this.selectedMasterclassId.set(id);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {masterclass: id},
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  closeMasterclass(): void {
    this.selectedMasterclassId.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {masterclass: null},
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  navigateMasterclass(direction: 'prev' | 'next'): void {
    const current = this.selectedMasterclass();
    if (!current) {
      return;
    }
    const adjacent = getAdjacentMasterclass(current.id, direction);
    if (adjacent) {
      this.openMasterclass(adjacent.id);
    }
  }
}
