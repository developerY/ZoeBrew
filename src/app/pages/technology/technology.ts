import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  COMPETITOR_BENCHMARKS,
  CompetitorCategory,
  EXECUTIVE_KPI_STRIP,
  GOVERNING_PRINCIPLES,
  STRUCTURAL_REALITIES,
  TECHNOLOGY_IMAGES,
} from '../../data/technology-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology',
  imports: [RouterLink, MatIconModule, Breadcrumbs, TechnologySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-surface">
      <!-- Top Architectural Context Bar -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg">
        <app-breadcrumbs [items]="breadcrumbs" />
        <div class="mt-3">
          <app-technology-subnav />
        </div>
      </section>

      <!-- Editorial Blueprint Hero -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Technology Blueprint · Automated Café Pavilion
            </span>
            <h1 class="font-headline text-display-md-mobile sm:text-display-md text-on-surface text-balance leading-tight">
              Hospitality Craft Meets Industrial Beverage Engineering.
            </h1>
            <p class="font-body text-body-lg text-on-surface-variant text-pretty leading-relaxed">
              The ZoeBrew Automated Café Pavilion unites warm architectural presence with a
              washdown five-station beverage factory inside a 5.61 m² footprint—delivering
              specialty espresso, ceremonial matcha, anti-retrogradation boba, real-fruit smoothies,
              and zero-proof botanical mocktails at 120–150 mixed drinks per hour.
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a
                routerLink="/technology/architecture"
                class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore 5-Station Hardware</span>
                <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
              </a>
              <a
                routerLink="/technology/infographic"
                data-testid="tech-hero-infographic-cta"
                class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <mat-icon class="text-body-md text-primary" aria-hidden="true">insights</mat-icon>
                <span>Interactive Infographic</span>
              </a>
              <a
                routerLink="/technology/economics"
                class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <mat-icon class="text-body-md" aria-hidden="true">query_stats</mat-icon>
                <span>Model Unit Economics</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <figure class="flex flex-col gap-2.5">
              <div class="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container">
                <img
                  [src]="heroImage"
                  alt="ZoeBrew 3.4 m by 1.65 m Automated Café Pavilion with fluted oak slats, forest green brass canopy, viewing glass, dual ADA ordering kiosks, and 12 thermal pickup cubbies"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover"
                />
              </div>
              <figcaption class="flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-on-surface-variant">
                <span>3.40 m W × 1.65 m D × 2.35 m H · ~1,350 kg Wet Operating Weight</span>
                <span class="text-copper">ASTM E84 Cladding · STC-42 Heated Glass</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- 4-Column Executive KPI Strip -->
        <div class="mt-gutter-xl pt-gutter-xl border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          @for (kpi of kpis; track kpi.label) {
            <div class="flex flex-col gap-1.5">
              <span class="font-headline text-headline-lg text-primary tabular-nums">
                {{ kpi.value }}
              </span>
              <span class="font-label text-label-md font-semibold text-on-surface">
                {{ kpi.label }}
              </span>
              <p class="font-body text-body-sm text-on-surface-variant leading-snug">
                {{ kpi.detail }}
              </p>
            </div>
          }
        </div>
      </section>

      <!-- Four Structural Engineering Realities -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="max-w-3xl flex flex-col gap-2 mb-gutter-xl">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Executive Synthesis
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface">
              Four Structural Realities Governing the Pavilion
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Every mechanical, thermal, and financial choice in the ZoeBrew blueprint resolves a
              proven bottleneck observed across first-generation automated coffee, boba, and smoothie
              kiosks.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            @for (item of realities; track item.number) {
              <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3">
                <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant/70">
                  <span class="font-label text-label-sm text-copper font-semibold tabular-nums">
                    REALITY {{ item.number }}
                  </span>
                </div>
                <h3 class="font-headline text-title-lg text-on-surface">
                  {{ item.title }}
                </h3>
                <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  {{ item.summary }}
                </p>
                <div class="pt-2 mt-auto border-t border-outline-variant/60">
                  <span class="font-label text-label-sm uppercase tracking-wider text-primary block mb-1">
                    ZoeBrew Engineering Decision
                  </span>
                  <p class="font-body text-body-sm text-on-surface leading-snug">
                    {{ item.engineeringDecision }}
                  </p>
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- Four Deep-Dive Blueprint Chapters -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-2 mb-gutter-xl">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Technical Architecture Dossiers
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface">
            Explore the Complete Systems Specification
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          @for (chapter of chapterCards; track chapter.path) {
            <a
              [routerLink]="chapter.path"
              class="group rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3 hover:border-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              [class.md:col-span-2]="chapter.featured"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-copper">
                  <mat-icon class="text-body-lg text-primary" aria-hidden="true">{{ chapter.icon }}</mat-icon>
                  <span>{{ chapter.chapterLabel }}</span>
                </span>
                <mat-icon
                  class="text-title-sm text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                >
                  arrow_forward
                </mat-icon>
              </div>
              <h3 class="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors">
                {{ chapter.title }}
              </h3>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                {{ chapter.description }}
              </p>
              <span class="pt-2 mt-auto font-label text-label-sm text-on-surface-variant border-t border-outline-variant/60">
                {{ chapter.specs }}
              </span>
            </a>
          }
        </div>
      </section>

      <!-- Filterable 13-Platform Competitive Benchmark Matrix -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div class="max-w-2xl flex flex-col gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
                Commercial Market Audit · 13 Benchmarked Platforms
              </span>
              <h2 class="font-headline text-headline-lg text-on-surface">
                Automated Beverage Landscape Benchmark
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant">
                Filter across coffee, matcha, boba, smoothie, and zero-proof multi-beverage systems
                to compare footprint, peak throughput, and architectural trade-offs.
              </p>
            </div>

            <!-- Category Filter Bar -->
            <div
              role="group"
              aria-label="Filter benchmark platforms by category"
              class="flex flex-wrap items-center gap-1.5"
              data-testid="competitor-filter-group"
            >
              @for (cat of categories; track cat) {
                <button
                  type="button"
                  (click)="selectedCategory.set(cat)"
                  [attr.aria-pressed]="selectedCategory() === cat"
                  class="px-3.5 py-1.5 rounded-full font-label text-label-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  [class]="
                    selectedCategory() === cat
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                  "
                >
                  {{ cat }}
                </button>
              }
            </div>
          </div>

          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[780px]" data-testid="competitor-benchmark-table">
                <thead>
                  <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    <th class="py-3.5 px-4">Platform</th>
                    <th class="py-3.5 px-4">Segment</th>
                    <th class="py-3.5 px-4">Footprint</th>
                    <th class="py-3.5 px-4">Throughput / Cycle</th>
                    <th class="py-3.5 px-4">Core Architecture</th>
                    <th class="py-3.5 px-4">Engineering Takeaway</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm">
                  @for (row of filteredBenchmarks(); track row.platform) {
                    <tr
                      [class]="
                        row.platform.startsWith('ZoeBrew')
                          ? 'bg-primary/5 font-medium text-on-surface'
                          : 'hover:bg-surface-container-low/50 text-on-surface-variant'
                      "
                    >
                      <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface whitespace-nowrap">
                        {{ row.platform }}
                      </td>
                      <td class="py-3.5 px-4 font-label text-label-sm text-secondary whitespace-nowrap">
                        {{ row.category }}
                      </td>
                      <td class="py-3.5 px-4 tabular-nums whitespace-nowrap">{{ row.footprint }}</td>
                      <td class="py-3.5 px-4 tabular-nums">{{ row.throughputAndCycle }}</td>
                      <td class="py-3.5 px-4">{{ row.architecture }}</td>
                      <td class="py-3.5 px-4 leading-snug">{{ row.keyTakeaway }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <div class="px-4 py-3 border-t border-outline-variant bg-surface-container-low/40 flex items-center justify-between font-label text-label-sm text-on-surface-variant">
              <span data-testid="competitor-count-label">
                Showing {{ filteredBenchmarks().length }} of {{ allBenchmarks.length }} benchmarked platforms
              </span>
              <span>Source: ZoeBrew Systems Engineering Blueprint</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Five Governing Design Principles -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-2 mb-gutter-xl">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Architectural Constitution
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface">
            Five Governing Design Principles
          </h2>
        </div>

        <div class="divide-y divide-outline-variant border-y border-outline-variant">
          @for (p of principles; track p.code) {
            <div class="py-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-baseline">
              <span class="md:col-span-1 font-label text-label-md font-semibold text-copper tabular-nums">
                {{ p.code }}
              </span>
              <h3 class="md:col-span-4 font-headline text-title-md text-on-surface">
                {{ p.title }}
              </h3>
              <p class="md:col-span-7 font-body text-body-sm text-on-surface-variant leading-relaxed">
                {{ p.description }}
              </p>
            </div>
          }
        </div>

        <!-- Bottom Chapter Navigation -->
        <div class="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            routerLink="/visit-us/autonomous-cafe"
            class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
            <span>See Guest Experience Formats</span>
          </a>
          <a
            routerLink="/technology/architecture"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <span>Next: 5-Station Hardware &amp; Food Engineering</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class Technology {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology'},
  ];

  readonly heroImage = TECHNOLOGY_IMAGES.pavilionHero;
  readonly kpis = EXECUTIVE_KPI_STRIP;
  readonly realities = STRUCTURAL_REALITIES;
  readonly allBenchmarks = COMPETITOR_BENCHMARKS;
  readonly principles = GOVERNING_PRINCIPLES;

  readonly categories: readonly CompetitorCategory[] = [
    'All',
    'Coffee',
    'Matcha & Tea',
    'Boba',
    'Smoothie',
    'Mocktail & Multi',
  ];

  readonly selectedCategory = signal<CompetitorCategory>('All');

  readonly filteredBenchmarks = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') {
      return this.allBenchmarks;
    }
    return this.allBenchmarks.filter((b) => b.category === cat);
  });

  readonly chapterCards = [
    {
      chapterLabel: 'Chapter 02 · Hardware & Food Science',
      title: '5-Station Hardware & Linear Puck Spine',
      description:
        'Explore allergen-isolated dual-milk espresso, N₂-guarded ceremonial matcha, steam-regenerated tapioca boba, ~64 dBA blend-in-cup smoothies, 35°F kombucha, and the 580 lb/day nugget ice core.',
      specs: '8 Contactless Movers · Franke SB1200 / Eversys C2m · 4-Col Anti-Jam Droppers',
      path: '/technology/architecture',
      icon: 'precision_manufacturing',
      featured: false,
    },
    {
      chapterLabel: 'Chapter 03 · Software & Edge AI',
      title: 'Digital Platform, Orchestration & Fleet IoT',
      description:
        'Interactive 5-drink backward-scheduled thermal synchronization visualizer, peak queueing dynamics, Jetson Orin NX 16 GB 4-camera Vision QA, and 12-cubby thermal smart lockers.',
      specs: '157 TOPS Edge AI · AWS IoT Greengrass v2 · PCI PTS v7.0 · Dual-5G + LiFePO₄ UPS',
      path: '/technology/platform',
      icon: 'hub',
      featured: false,
    },
    {
      chapterLabel: 'Chapter 04–06 · Compliance & Cold Chain',
      title: 'Food Safety, Compliance, Design & MEP',
      description:
        'Automated 2:00 AM–3:00 AM 5-stage CIP/SIP sanitation, 275 nm UV-C LED water treatment, 8 mandatory 2027 certifications, 4-zone isolation, 50 A 3-phase MEP, and 400-cup autonomy audit.',
      specs: 'UL 751 Ed. 9 · NSF/ANSI 25-2023 · CA HSC § 114145(c) · 11.20 kW PLC Cap',
      path: '/technology/safety-mep',
      icon: 'verified_user',
      featured: false,
    },
    {
      chapterLabel: 'Chapter 07 · Commercial Economics',
      title: 'Unit Economics, 13-Subsystem BOM & Rollout',
      description:
        'Interactive unit economics and route-density calculator comparing Flagship Scale, Core-3 Phase 1, and Pilot CapEx alongside itemized BOM cost-down, 5 venue P&Ls, and 3-phase deployment.',
      specs: '$135,747 Scale CapEx · $119.6K EBITDA · 18.0-mo Payback · Sec. 179 Shield',
      path: '/technology/economics',
      icon: 'query_stats',
      featured: false,
    },
    {
      chapterLabel: 'Interactive Visual Blueprint · Charts & 3D WebGL',
      title: 'Automated Beverage Pavilion Interactive Infographic',
      description:
        'Launch the full interactive engineering canvas featuring the walk-up parallel order simulator, nine live Chart.js telemetry & BOM visualizations, 4-zone elevation explorer, and an interactive 3D EBITDA landscape surface.',
      specs: 'Walk-Up Parallel Gantt · 9 Live Charts · Interactive 3D EBITDA Surface · Full-Screen View',
      path: '/technology/infographic',
      icon: 'insights',
      featured: true,
    },
  ] as const;
}
