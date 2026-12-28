import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  FLEET_COMMAND_LOOPS,
  QUEUE_PERFORMANCE_TIERS,
  SYNC_ORDER_DRINKS,
  TECHNOLOGY_IMAGES,
  computeThermalSyncSchedule,
} from '../../data/technology-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology-platform',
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

      <!-- Hero: Smart Lockers, Vision QA & Omnichannel Ordering -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-7 flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Chapter 03 · Edge Orchestration, Vision QA &amp; Fleet IoT
            </span>
            <h1 class="font-headline text-display-md-mobile sm:text-display-md text-on-surface leading-tight">
              Synchronized Craft, Edge Vision Verification &amp; Thermal Handoff.
            </h1>
            <p class="font-body text-body-lg text-on-surface-variant leading-relaxed">
              A deterministic two-layer control stack separates safety-critical motion and health
              lockouts (Layer 1 Safety PLC) from cloud-connected scheduling, 157 TOPS computer-vision
              inspection, and 12-cubby thermally zoned pickup lockers (Layer 2 Jetson + AWS IoT
              Greengrass v2).
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-3 border-t border-outline-variant">
              <div class="flex flex-col gap-0.5">
                <span class="font-headline text-title-lg text-primary tabular-nums">157 TOPS</span>
                <span class="font-label text-label-sm text-on-surface-variant">
                  Jetson Orin NX 16 GB · 4-Cam Vision QA
                </span>
              </div>
              <div class="flex flex-col gap-0.5">
                <span class="font-headline text-title-lg text-primary tabular-nums">12 Cubbies</span>
                <span class="font-label text-label-sm text-on-surface-variant">
                  4 Hot · 4 Cold · 4 Ambient Smart Lockers
                </span>
              </div>
              <div class="flex flex-col gap-0.5">
                <span class="font-headline text-title-lg text-primary tabular-nums">PCI 7.0</span>
                <span class="font-label text-label-sm text-on-surface-variant">
                  P2PE Payments + FASTER Act 9-Allergen Routing
                </span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            <figure class="flex flex-col gap-2.5">
              <div class="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container">
                <img
                  [src]="lockersImage"
                  alt="ZoeBrew 12-cubby thermally zoned pass-through smart pickup lockers illuminated at 5000K displaying iced matcha, velvet cappuccino, and ruby hibiscus botanical mocktail"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover"
                />
              </div>
              <figcaption class="font-label text-label-sm text-on-surface-variant">
                Hatco / Apex-class NSF &amp; UL EPH thermal pass-through lockers with QR/NFC unlock
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Interactive 5-Drink Backward-Scheduled Thermal Synchronization Visualizer -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div class="max-w-2xl flex flex-col gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
                Interactive Group-Order Scheduler
              </span>
              <h2 class="font-headline text-headline-lg text-on-surface">
                5-Drink Backward-Scheduled Thermal Synchronization
              </h2>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                When a family or office team orders five different drinks simultaneously, starting
                everything at t = 0 s leaves the sparkling mocktail sitting 60 seconds while the
                smoothie blends. Backward scheduling delays fast stations so all five drinks land in
                their thermal cubbies within a crisp 12-second arrival window.
              </p>
            </div>

            <div
              role="group"
              aria-label="Choose scheduling algorithm"
              class="flex flex-wrap items-center gap-2 shrink-0"
              data-testid="sync-mode-toggle"
            >
              <button
                type="button"
                (click)="scheduleMode.set('synchronized')"
                [attr.aria-pressed]="scheduleMode() === 'synchronized'"
                data-testid="sync-btn-synchronized"
                class="px-4 py-2 rounded-full font-label text-label-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class]="
                  scheduleMode() === 'synchronized'
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary'
                "
              >
                Backward-Scheduled Sync
              </button>
              <button
                type="button"
                (click)="scheduleMode.set('naive')"
                [attr.aria-pressed]="scheduleMode() === 'naive'"
                data-testid="sync-btn-naive"
                class="px-4 py-2 rounded-full font-label text-label-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class]="
                  scheduleMode() === 'naive'
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary'
                "
              >
                Naive Parallel Start (t = 0 s)
              </button>
            </div>
          </div>

          @let sched = schedule();
          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <!-- Summary Telemetry Bar -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div>
                <span class="font-label text-label-sm text-on-surface-variant block">Total Order Makespan</span>
                <span class="font-headline text-title-lg text-on-surface tabular-nums" data-testid="sync-makespan">
                  {{ sched.makespanSeconds }} s
                </span>
              </div>
              <div>
                <span class="font-label text-label-sm text-on-surface-variant block">Cup Arrival Spread Window</span>
                <span
                  class="font-headline text-title-lg tabular-nums"
                  [class]="sched.arrivalSpreadSeconds <= 15 ? 'text-primary' : 'text-error'"
                  data-testid="sync-spread"
                >
                  {{ sched.arrivalSpreadSeconds }} s
                </span>
              </div>
              <div>
                <span class="font-label text-label-sm text-on-surface-variant block">Thermal &amp; Foam Quality</span>
                <span class="font-headline text-title-sm text-on-surface">
                  {{
                    sched.arrivalSpreadSeconds <= 15
                      ? 'Peak crema, crisp ice & frozen viscosity preserved'
                      : 'Early drinks sit up to 60 s losing foam & carbonation'
                  }}
                </span>
              </div>
            </div>

            <!-- Timeline Rows -->
            <div class="flex flex-col gap-4">
              @for (item of sched.items; track item.drink.id) {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                  <div class="lg:col-span-4 flex flex-col">
                    <span class="font-headline text-title-sm text-on-surface">{{ item.drink.name }}</span>
                    <span class="font-label text-label-sm text-on-surface-variant">
                      {{ item.drink.station }} · {{ item.drink.lockerZone }}
                    </span>
                  </div>

                  <div class="lg:col-span-6">
                    <div class="relative h-8 rounded-lg bg-surface-container border border-outline-variant/60 overflow-hidden">
                      <div
                        class="absolute top-1 bottom-1 rounded-md bg-primary flex items-center justify-between px-2.5 text-on-primary font-label text-[11px] tabular-nums transition-all duration-300"
                        [style.left.%]="barLeftPct(item.startOffsetSeconds, sched.makespanSeconds)"
                        [style.width.%]="barWidthPct(item.totalDurationSeconds, sched.makespanSeconds)"
                      >
                        <span>t+{{ item.startOffsetSeconds }}s</span>
                        <span>{{ item.finishSeconds }}s</span>
                      </div>
                    </div>
                  </div>

                  <div class="lg:col-span-2 lg:text-right font-label text-label-sm tabular-nums text-on-surface-variant">
                    <span>Prep {{ item.drink.prepSeconds }}s + QA {{ item.drink.transitAndQaSeconds }}s</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Peak Queueing Dynamics & Vision QA Inspection -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div class="lg:col-span-7 flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Stochastic Queueing Model
            </span>
            <h2 class="font-headline text-headline-md text-on-surface">
              Peak Rush-Hour Throughput &amp; Queueing Knee
            </h2>
            <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
              Discrete-event simulation of the 8-mover linear spine confirms sub-90-second median
              waits at 120 drinks/hr. Beyond 70–74% utilization (~180 drinks/hr), wait times bend
              steeply—triggering mobile pre-order slot pacing to preserve hospitality quality.
            </p>

            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      <th class="py-3 px-4">Arrival Rate</th>
                      <th class="py-3 px-4">Utilization</th>
                      <th class="py-3 px-4">Median Wait</th>
                      <th class="py-3 px-4">p90 Wait</th>
                      <th class="py-3 px-4">System Behavior</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                    @for (tier of queueTiers; track tier.arrivalRate) {
                      <tr>
                        <td class="py-3 px-4 font-headline text-title-sm text-on-surface tabular-nums whitespace-nowrap">
                          {{ tier.arrivalRate }}
                        </td>
                        <td class="py-3 px-4 tabular-nums whitespace-nowrap">{{ tier.spineUtilization }}</td>
                        <td class="py-3 px-4 font-semibold text-primary tabular-nums whitespace-nowrap">
                          {{ tier.medianWait }}
                        </td>
                        <td class="py-3 px-4 tabular-nums whitespace-nowrap">{{ tier.p90Wait }}</td>
                        <td class="py-3 px-4 leading-snug">{{ tier.operatingState }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Automated Quality Gate &amp; Omnichannel
            </span>
            <h2 class="font-headline text-headline-md text-on-surface">
              4-Camera Edge Vision QA &amp; Allergen Routing
            </h2>

            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-4">
              <div>
                <span class="font-label text-label-sm text-copper uppercase">Jetson Orin NX 16 GB Archway</span>
                <p class="font-body text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  Every finished cup passes through an illuminated 4-camera inspection tunnel before
                  locker insertion—verifying liquid meniscus height, microfoam/matcha layering, heat
                  film or snap-lid seal integrity, and zero rim spills. Defective cups auto-divert to
                  a sealed reject chute and immediately trigger a silent remake.
                </p>
              </div>
              <div class="pt-3 border-t border-outline-variant/70">
                <span class="font-label text-label-sm text-copper uppercase">FASTER Act 9-Allergen Guardrails</span>
                <p class="font-body text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  Dual 22&quot; ADA HMIs and mobile ordering collect dairy, tree-nut, soy, and sesame
                  profiles up front—locking allergen-restricted drinks to dedicated plant-based milk
                  lines and logged purge cycles.
                </p>
              </div>
              <div class="pt-3 border-t border-outline-variant/70">
                <span class="font-label text-label-sm text-copper uppercase">PCI DSS v4.0.1 &amp; PTS v7.0</span>
                <p class="font-body text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  Hardware-encrypted P2PE contactless EMV terminals keep raw cardholder data out of
                  the pavilion’s compute network, minimizing annual PCI compliance scope.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Four-Layer Edge & Fleet Telemetry Architecture -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="max-w-3xl flex flex-col gap-2 mb-gutter-xl">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Resilient Fleet IoT Stack
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface">
              Four Control &amp; Telemetry Loops Sustaining 98.5%+ Uptime
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            @for (loop of fleetLoops; track loop.number) {
              <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-2.5">
                <div class="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/70">
                  <span class="font-label text-label-sm text-copper font-semibold tabular-nums">
                    LOOP {{ loop.number }}
                  </span>
                  <span class="font-label text-label-sm text-primary tabular-nums">
                    {{ loop.slaTarget }}
                  </span>
                </div>
                <h3 class="font-headline text-title-md text-on-surface">{{ loop.name }}</h3>
                <span class="font-label text-label-sm text-secondary">{{ loop.stack }}</span>
                <p class="font-body text-body-sm text-on-surface-variant leading-relaxed pt-1">
                  {{ loop.description }}
                </p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- Bottom Chapter Navigation -->
      <section class="max-w-7xl mx-auto px-page-margin py-gutter-xl">
        <div class="flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            routerLink="/technology/architecture"
            class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
            <span>Previous: 5-Station Hardware</span>
          </a>
          <a
            routerLink="/technology/safety-mep"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <span>Next: Food Safety, Compliance &amp; MEP</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class TechnologyPlatform {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology', path: '/technology'},
    {label: 'Platform & Fleet IoT'},
  ];

  readonly lockersImage = TECHNOLOGY_IMAGES.visionSmartLockers;
  readonly queueTiers = QUEUE_PERFORMANCE_TIERS;
  readonly fleetLoops = FLEET_COMMAND_LOOPS;

  readonly scheduleMode = signal<'synchronized' | 'naive'>('synchronized');
  readonly schedule = computed(() =>
    computeThermalSyncSchedule(SYNC_ORDER_DRINKS, this.scheduleMode()),
  );

  barLeftPct(startOffset: number, makespan: number): number {
    if (makespan <= 0) {
      return 0;
    }
    return (startOffset / makespan) * 100;
  }

  barWidthPct(duration: number, makespan: number): number {
    if (makespan <= 0) {
      return 0;
    }
    return Math.max(12, (duration / makespan) * 100);
  }
}
