import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  AUTONOMY_CONSUMABLES,
  CIP_STAGES,
  COMPLIANCE_MATRIX,
  FIELD_OPS_SOP,
  MEP_SPECIFICATIONS,
  PAVILION_ZONES,
  TECHNOLOGY_IMAGES,
} from '../../data/technology-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology-safety-mep',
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

      <!-- Hero: Hygienic Core, CIP/SIP & UV-C vs Ozone -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-7 flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Chapters 04–06 · Sanitation, Compliance, MEP &amp; Cold Chain
            </span>
            <h1 class="font-headline text-display-md-mobile sm:text-display-md text-on-surface leading-tight">
              2027 Regulatory Compliance Engineered Into the Metal.
            </h1>
            <p class="font-body text-body-lg text-on-surface-variant leading-relaxed">
              Food safety in an unattended specialty beverage pavilion cannot be retrofitted.
              ZoeBrew integrates automated 2:00 AM–3:00 AM five-stage CIP/SIP, 275 nm UV-C LED
              water polishing, independent ≤150 g R-290 circuits, and a hermetically separated dry
              electronics bay from day one.
            </p>

            <div class="rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-md">
              <span class="font-label text-label-sm uppercase tracking-wider text-copper block mb-1">
                Sanitation Trade Decision: 275 nm UV-C LED Over Gaseous Ozone
              </span>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Gaseous ozone degrades silicone seals, strips delicate floral mocktail aromatics, and
                introduces OSHA ambient exposure hazards inside enclosed airport and hospital
                lobbies. Inline 275 nm UV-C LED reactors achieve &ge;4-log microbial inactivation at
                &ge;40 mJ/cm² with zero off-gassing and zero flavor impact.
              </p>
            </div>
          </div>

          <div class="lg:col-span-5">
            <figure class="flex flex-col gap-2.5">
              <div class="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container">
                <img
                  [src]="sanitationImage"
                  alt="Cutaway engineering view of ZoeBrew's 316L stainless Bag-in-Box cold-chain bay, 275 nm UV-C LED water treatment manifold, automated CIP loop, and hermetically isolated upper dry DIN-rail PLC cabinet"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover"
                />
              </div>
              <figcaption class="font-label text-label-sm text-on-surface-variant">
                Zone C Refrigerated BiB &amp; UV-C Core hermetically separated from Zone D Dry PLC Bay
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Automated 2:00 AM - 3:00 AM 5-Stage CIP/SIP Protocol -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="max-w-3xl flex flex-col gap-2 mb-gutter-lg">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Overnight Automated Sanitation · 60-Minute Closed Loop
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface">
              2:00 AM–3:00 AM Five-Stage CIP/SIP Verification Cycle
            </h2>
            <p class="font-body text-body-sm text-on-surface-variant">
              Every night without human intervention, the Safety PLC executes a closed-loop cleaning
              and thermal sterilization cycle and signs an auditable digital certificate—locking
              morning sales automatically if any conductivity, flow, or thermal gate fails.
            </p>
          </div>

          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    <th class="py-3.5 px-4">Stage</th>
                    <th class="py-3.5 px-4">Window</th>
                    <th class="py-3.5 px-4">Chemistry &amp; Temperature</th>
                    <th class="py-3.5 px-4">Target Subsystems</th>
                    <th class="py-3.5 px-4">Automated Verification Gate</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                  @for (stage of cipStages; track stage.stage) {
                    <tr>
                      <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface whitespace-nowrap">
                        {{ stage.stage }}
                      </td>
                      <td class="py-3.5 px-4 font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
                        {{ stage.window }}
                      </td>
                      <td class="py-3.5 px-4">{{ stage.chemistryAndTemp }}</td>
                      <td class="py-3.5 px-4">{{ stage.targetSubsystems }}</td>
                      <td class="py-3.5 px-4 text-on-surface">{{ stage.verificationGate }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Mandatory 2027 Regulatory Compliance Matrix -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-2 mb-gutter-lg">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Certification Lock · Phase 0 Gate
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface">
            Mandatory 2027 Regulatory &amp; Safety Compliance Matrix
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          @for (std of compliance; track std.code) {
            <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-md flex flex-col gap-2">
              <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant/70">
                <h3 class="font-headline text-title-md text-primary">{{ std.code }}</h3>
                <span class="font-label text-label-sm text-copper">{{ std.authority }}</span>
              </div>
              <span class="font-label text-label-sm text-on-surface font-medium">{{ std.scope }}</span>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                {{ std.engineeringImplementation }}
              </p>
            </article>
          }
        </div>
      </section>

      <!-- 4-Zone Internal Isolation & Complete Site MEP Utility Table -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div>
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Industrial Design &amp; Thermal Zoning
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-lg">
              Four-Zone Internal Architectural Isolation Map
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              @for (z of zones; track z.zone) {
                <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-2.5">
                  <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant/70">
                    <span class="font-label text-label-sm font-semibold text-copper uppercase">{{ z.zone }}</span>
                    <span class="font-label text-label-sm text-secondary">{{ z.environment }}</span>
                  </div>
                  <h3 class="font-headline text-title-md text-on-surface">{{ z.title }}</h3>
                  <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">{{ z.contents }}</p>
                  <p class="font-body text-body-sm text-on-surface pt-2 mt-auto border-t border-outline-variant/60">
                    {{ z.isolationSpec }}
                  </p>
                </article>
              }
            </div>
          </div>

          <div>
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Site Readiness Specification
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-md">
              Complete MEP Utility &amp; Structural Requirements
            </h2>
            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      <th class="py-3.5 px-4">Utility Discipline</th>
                      <th class="py-3.5 px-4">Site Connection / Capacity</th>
                      <th class="py-3.5 px-4">Design Load &amp; Engineering Notes</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                    @for (mep of mepRows; track mep.utility) {
                      <tr>
                        <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface whitespace-nowrap">
                          {{ mep.utility }}
                        </td>
                        <td class="py-3.5 px-4 font-medium text-primary tabular-nums">
                          {{ mep.requirement }}
                        </td>
                        <td class="py-3.5 px-4 leading-snug">{{ mep.designLoadAndNotes }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Cold-Chain 400-Cup Autonomy Audit & 35-40 Min FieldOps SOP -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
        <div>
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Chapter 06 · Cold-Chain Supply Architecture
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-md">
            400-Cup Daily Autonomy &amp; Shelf-Life Audit
          </h2>
          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    <th class="py-3.5 px-4">Consumable Category</th>
                    <th class="py-3.5 px-4">Standardized Format &amp; Temp</th>
                    <th class="py-3.5 px-4">Unopened / Connected Shelf Life</th>
                    <th class="py-3.5 px-4">Loaded Autonomy (Mixed)</th>
                    <th class="py-3.5 px-4">Quality &amp; Lockout Protocol</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                  @for (row of autonomyRows; track row.category) {
                    <tr [class]="row.loadedAutonomy.includes('Binding Limit') ? 'bg-primary/5 text-on-surface font-medium' : ''">
                      <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface">{{ row.category }}</td>
                      <td class="py-3.5 px-4">{{ row.formatAndTemp }}</td>
                      <td class="py-3.5 px-4 tabular-nums">{{ row.shelfLife }}</td>
                      <td class="py-3.5 px-4 tabular-nums text-primary font-medium">{{ row.loadedAutonomy }}</td>
                      <td class="py-3.5 px-4 leading-snug">{{ row.controlProtocol }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 35-40 Minute Daily FieldOps SOP -->
        <div>
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Field Operations Discipline · 37 Minutes Total
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface mt-1 mb-gutter-md">
            Daily Technician Replenishment SOP (1:6 to 1:9 Route Ratio)
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            @for (step of fieldSop; track step.step) {
              <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-md flex flex-col gap-2">
                <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant/70">
                  <span class="font-label text-label-sm text-copper font-semibold tabular-nums">
                    STEP {{ step.step }}
                  </span>
                  <span class="font-label text-label-sm text-primary font-semibold tabular-nums">
                    {{ step.duration }}
                  </span>
                </div>
                <h3 class="font-headline text-title-sm text-on-surface">{{ step.title }}</h3>
                <p class="font-body text-body-sm text-on-surface-variant leading-snug">{{ step.details }}</p>
              </article>
            }
          </div>
        </div>

        <!-- Bottom Chapter Navigation -->
        <div class="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            routerLink="/technology/platform"
            class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
            <span>Previous: Platform &amp; Fleet IoT</span>
          </a>
          <a
            routerLink="/technology/economics"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <span>Next: Unit Economics, BOM &amp; Rollout</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class TechnologySafetyMep {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology', path: '/technology'},
    {label: 'Safety, Hygiene & MEP'},
  ];

  readonly sanitationImage = TECHNOLOGY_IMAGES.mepSanitationCore;
  readonly cipStages = CIP_STAGES;
  readonly compliance = COMPLIANCE_MATRIX;
  readonly zones = PAVILION_ZONES;
  readonly mepRows = MEP_SPECIFICATIONS;
  readonly autonomyRows = AUTONOMY_CONSUMABLES;
  readonly fieldSop = FIELD_OPS_SOP;
}
