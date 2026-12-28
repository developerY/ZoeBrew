import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  BEVERAGE_STATIONS,
  BeverageStation,
  ESPRESSO_COMPARISON,
  TECHNOLOGY_IMAGES,
  TOPOLOGY_COMPARISON,
} from '../../data/technology-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology-architecture',
  imports: [RouterLink, MatIconModule, Breadcrumbs, TechnologySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-surface">
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg">
        <app-breadcrumbs [items]="breadcrumbs" />
        <div class="mt-3">
          <app-technology-subnav />
        </div>
      </section>

      <!-- Header & Linear Spine Cutaway Visual -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-3 mb-gutter-xl">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Chapter 02 · Beverage Food Science &amp; Motion Topology
          </span>
          <h1 class="font-headline text-display-md-mobile sm:text-display-md text-on-surface leading-tight">
            Five Parallel Craft Stations on One Washdown Magnetic Spine.
          </h1>
          <p class="font-body text-body-lg text-on-surface-variant leading-relaxed">
            Instead of serializing five radically different beverage disciplines behind one slow
            articulated robot arm, ZoeBrew glides eight contactless magnetic pucks past dedicated
            commercial extraction, whisking, boba regeneration, blending, and botanical manifolds.
          </p>
        </div>

        <figure class="flex flex-col gap-3">
          <div class="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container">
            <img
              [src]="cutawayImage"
              alt="Interior engineering cutaway of ZoeBrew's stainless washdown linear magnetic puck spine passing five parallel craft stations toward an illuminated computer-vision inspection archway"
              referrerpolicy="no-referrer"
              class="w-full h-full object-cover"
            />
          </div>
          <figcaption class="flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-on-surface-variant">
            <span>Left to Right: Dual-Milk Espresso · Ceremonial Matcha · Steam-Regen Boba · Quiet Smoothie Bay · 14-Valve Mocktail Tap · Vision QA Archway</span>
            <span class="text-copper">IP65/69K Stainless Linear Stator · 8 Independent Movers</span>
          </figcaption>
        </figure>
      </section>

      <!-- Interactive 5-Station Hardware Explorer -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="flex flex-col gap-2 mb-gutter-lg">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Interactive Hardware Dossier
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface">
              Inspect Each Beverage Craft Module
            </h2>
          </div>

          <!-- Station Selector Tabs -->
          <div
            role="tablist"
            aria-label="Select beverage station"
            class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-gutter-lg"
            data-testid="station-selector-tabs"
          >
            @for (station of stations; track station.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="selectedStationId() === station.id"
                [attr.data-testid]="'station-tab-' + station.id"
                (click)="selectedStationId.set(station.id)"
                class="text-left p-3.5 rounded-xl border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class]="
                  selectedStationId() === station.id
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
                "
              >
                <span
                  class="font-label text-label-sm block tabular-nums"
                  [class]="selectedStationId() === station.id ? 'text-on-primary/80' : 'text-copper'"
                >
                  STATION {{ station.number }}
                </span>
                <span class="font-headline text-title-sm block mt-0.5 leading-snug">
                  {{ station.shortName }}
                </span>
                <span
                  class="font-label text-[11px] block mt-1"
                  [class]="selectedStationId() === station.id ? 'text-on-primary/75' : 'text-on-surface-variant'"
                >
                  {{ station.phase }}
                </span>
              </button>
            }
          </div>

          <!-- Active Station Detail Panel -->
          @let active = activeStation();
          <article
            role="tabpanel"
            data-testid="active-station-panel"
            class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div class="flex flex-col gap-1.5 max-w-3xl">
                <span class="font-label text-label-sm uppercase tracking-wider text-copper">
                  Station {{ active.number }} · {{ active.phase }}
                </span>
                <h3 class="font-headline text-headline-md text-on-surface">
                  {{ active.name }}
                </h3>
                <p class="font-body text-body-md text-on-surface-variant">
                  {{ active.headline }}
                </p>
              </div>

              <div class="grid grid-cols-3 gap-gutter-md shrink-0 lg:text-right">
                <div class="flex flex-col">
                  <span class="font-label text-label-sm text-on-surface-variant">Cycle Time</span>
                  <span class="font-headline text-title-md text-primary tabular-nums">
                    {{ active.cycleTime }}
                  </span>
                </div>
                <div class="flex flex-col">
                  <span class="font-label text-label-sm text-on-surface-variant">Capacity</span>
                  <span class="font-headline text-title-md text-primary tabular-nums">
                    {{ active.hourlyCapacity }}
                  </span>
                </div>
                <div class="flex flex-col">
                  <span class="font-label text-label-sm text-on-surface-variant">Scale BOM</span>
                  <span class="font-headline text-title-md text-primary tabular-nums">
                    {{ active.scaleBom }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Food Science Block -->
            <div class="rounded-xl bg-surface-container-low/70 border border-outline-variant/80 p-gutter-md">
              <span class="font-label text-label-sm uppercase tracking-wider text-secondary block mb-1.5">
                Food Engineering &amp; Chemistry Rationale
              </span>
              <p class="font-body text-body-md text-on-surface leading-relaxed">
                {{ active.foodScience }}
              </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
              <div class="flex flex-col gap-2.5">
                <span class="font-label text-label-sm uppercase tracking-wider text-primary">
                  Mechanical &amp; Fluidic Architecture
                </span>
                <ul class="flex flex-col gap-2.5">
                  @for (point of active.mechanicalArchitecture; track $index) {
                    <li class="flex items-start gap-2.5 font-body text-body-sm text-on-surface-variant leading-snug">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        precision_manufacturing
                      </mat-icon>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="flex flex-col gap-2.5">
                <span class="font-label text-label-sm uppercase tracking-wider text-primary">
                  Hygiene, Allergen &amp; Margin Safeguards
                </span>
                <ul class="flex flex-col gap-2.5">
                  @for (point of active.hygieneAndSafeguards; track $index) {
                    <li class="flex items-start gap-2.5 font-body text-body-sm text-on-surface-variant leading-snug">
                      <mat-icon class="text-body-md text-copper shrink-0 mt-0.5" aria-hidden="true">
                        verified
                      </mat-icon>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-outline-variant">
              @for (kpi of active.kpis; track $index) {
                <div class="flex flex-col gap-0.5">
                  <span class="font-label text-label-sm text-on-surface-variant">{{ kpi.label }}</span>
                  <span class="font-headline text-title-md text-on-surface tabular-nums">{{ kpi.value }}</span>
                </div>
              }
            </div>
          </article>
        </div>
      </section>

      <!-- Shared Ice Core & Anti-Jam Cup Handling Callout -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3">
            <span class="font-label text-label-sm uppercase tracking-wider text-copper">
              Solving the Rush-Hour Ice Bottleneck
            </span>
            <h2 class="font-headline text-headline-sm text-on-surface">
              580 lb/day Follett Horizon Elite R-290 + 50 lb ID50X Metered Core
            </h2>
            <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
              Because 70–75% of ZoeBrew beverages are iced (~200 g per drink plus smoothie ice),
              a conventional 425 lb/day maker with a 25 lb bin runs dry above 102 drinks/hr.
              Upgrading to a 580 lb/day Follett RIDE remote-delivery Chewblet ice maker feeding a
              50 lb ID50X metered auger sustains 150 drinks/hr across multi-hour airport rushes.
            </p>
            <div class="grid grid-cols-2 gap-4 pt-3 mt-auto border-t border-outline-variant/70">
              <div>
                <span class="font-headline text-title-lg text-primary tabular-nums">580 lb/day</span>
                <span class="font-label text-label-sm text-on-surface-variant block">R-290 Chewblet Production</span>
              </div>
              <div>
                <span class="font-headline text-title-lg text-primary tabular-nums">50 lb Bin</span>
                <span class="font-label text-label-sm text-on-surface-variant block">Metered ±10 g Ice Chute</span>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3">
            <span class="font-label text-label-sm uppercase tracking-wider text-copper">
              Zero-Jam Cup Dispensing &amp; Hybrid Closure
            </span>
            <h2 class="font-headline text-headline-sm text-on-surface">
              4-Column 400-Cup Optical Magazines + Dual Sealer/Lidder
            </h2>
            <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
              Cup-dropper jams are the #1 nuisance fault in unattended kiosks. ZoeBrew enforces
              single-vendor tight-tolerance cup rims loaded directly from sealed sanitary sleeves
              (CA HSC § 114145(d)), using servo-indexed rotary escapements with dual through-beam
              optical confirmation and both 500/hr boba heat-sealing and snap-lidding.
            </p>
            <div class="grid grid-cols-2 gap-4 pt-3 mt-auto border-t border-outline-variant/70">
              <div>
                <span class="font-headline text-title-lg text-primary tabular-nums">400 Cups</span>
                <span class="font-label text-label-sm text-on-surface-variant block">4× 100-Cup Anti-Jam Columns</span>
              </div>
              <div>
                <span class="font-headline text-title-lg text-primary tabular-nums">500 / hr</span>
                <span class="font-label text-label-sm text-on-surface-variant block">Film Sealer + 250 Snap Lids</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Espresso Engine Trade-Study Table -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div>
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Station 01 Trade Study
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-md">
              Commercial Super-Automatic Espresso Benchmarks
            </h2>
            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[740px]">
                  <thead>
                    <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      <th class="py-3.5 px-4">Commercial Engine</th>
                      <th class="py-3.5 px-4">Hourly Output</th>
                      <th class="py-3.5 px-4">Milk Architecture</th>
                      <th class="py-3.5 px-4">Allergen &amp; CIP</th>
                      <th class="py-3.5 px-4">Width / Power</th>
                      <th class="py-3.5 px-4">ZoeBrew Role</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                    @for (row of espressoRows; track row.model) {
                      <tr class="hover:bg-surface-container-low/40">
                        <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface">{{ row.model }}</td>
                        <td class="py-3.5 px-4 tabular-nums whitespace-nowrap">{{ row.hourlyThroughput }}</td>
                        <td class="py-3.5 px-4">{{ row.milkArchitecture }}</td>
                        <td class="py-3.5 px-4">{{ row.allergenSafety }}</td>
                        <td class="py-3.5 px-4 tabular-nums whitespace-nowrap">{{ row.footprintAndPower }}</td>
                        <td class="py-3.5 px-4 text-on-surface">{{ row.zoebrewVerdict }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Motion Topology Comparison Table -->
          <div>
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Automation Motion Trade Study
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-md">
              Why a Hygienic Linear Magnetic Puck Spine Wins
            </h2>
            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[740px]">
                  <thead>
                    <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      <th class="py-3.5 px-4">Engineering Dimension</th>
                      <th class="py-3.5 px-4">6-Axis Articulated Arm</th>
                      <th class="py-3.5 px-4">Rotary Index Carousel</th>
                      <th class="py-3.5 px-4 text-primary">ZoeBrew Linear Magnetic Spine</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                    @for (row of topologyRows; track row.dimension) {
                      <tr>
                        <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface">{{ row.dimension }}</td>
                        <td class="py-3.5 px-4">{{ row.sixAxisArm }}</td>
                        <td class="py-3.5 px-4">{{ row.rotaryCarousel }}</td>
                        <td class="py-3.5 px-4 bg-primary/5 text-on-surface font-medium">{{ row.linearMagneticSpine }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Chapter Navigation -->
      <section class="max-w-7xl mx-auto px-page-margin py-gutter-xl">
        <div class="flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            routerLink="/technology"
            class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
            <span>Previous: Pavilion Blueprint</span>
          </a>
          <a
            routerLink="/technology/platform"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <span>Next: Digital Platform, Vision QA &amp; Fleet IoT</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class TechnologyArchitecture {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology', path: '/technology'},
    {label: '5-Station Hardware'},
  ];

  readonly cutawayImage = TECHNOLOGY_IMAGES.linearSpineCutaway;
  readonly stations = BEVERAGE_STATIONS;
  readonly espressoRows = ESPRESSO_COMPARISON;
  readonly topologyRows = TOPOLOGY_COMPARISON;

  readonly selectedStationId = signal<BeverageStation['id']>('espresso');

  readonly activeStation = computed(() => {
    const id = this.selectedStationId();
    return this.stations.find((s) => s.id === id) ?? this.stations[0];
  });
}
