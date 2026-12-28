import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {CurrencyPipe, DecimalPipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  BOM_SUBSYSTEMS,
  PAVILION_CONFIGS,
  PavilionConfigId,
  ROLLOUT_PHASES,
  ROUTE_DENSITIES,
  RouteDensityId,
  VENUE_ARCHETYPES,
  calculatePavilionEconomics,
} from '../../data/technology-data';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {TechnologySubnav} from '../../shared/technology-subnav';

@Component({
  selector: 'app-technology-economics',
  imports: [RouterLink, CurrencyPipe, DecimalPipe, MatIconModule, Breadcrumbs, TechnologySubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-surface">
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg">
        <app-breadcrumbs [items]="breadcrumbs" />
        <div class="mt-3">
          <app-technology-subnav />
        </div>
      </section>

      <!-- Header -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-gutter-xl">
        <div class="max-w-3xl flex flex-col gap-3">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Chapter 07 · Unit Economics, BOM &amp; Capital Strategy
          </span>
          <h1 class="font-headline text-display-md-mobile sm:text-display-md text-on-surface leading-tight">
            Fully-Loaded Pavilion Economics Built for Real-World Scale.
          </h1>
          <p class="font-body text-body-lg text-on-surface-variant leading-relaxed">
            Every figure below models conservative 2027 operating realities: 98% uptime, 5% promo
            drag, 2% remakes, 2.6% + $0.08 payment processing, 6% maintenance reserve, $450/mo
            central NOC, burdened W-2 field technicians ($38/hr + refrigerated Sprinter), and a 75%
            Year-1 demand ramp.
          </p>
        </div>
      </section>

      <!-- Interactive Unit Economics & Route-Density Calculator -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="flex flex-col xl:flex-row xl:items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
                Interactive Financial Simulator
              </span>
              <h2 class="font-headline text-headline-lg text-on-surface mt-1">
                Pavilion Unit Economics &amp; Route-Density Model
              </h2>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                (click)="applyPreset('flagship-scale', '1:6', 140, 15)"
                class="px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Flagship Baseline (140/d)
              </button>
              <button
                type="button"
                (click)="applyPreset('core3-scale', '1:6', 118, 15)"
                class="px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Core-3 Launch (118/d)
              </button>
              <button
                type="button"
                (click)="applyPreset('flagship-scale', '1:9', 160, 12)"
                class="px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                24/7 Hospital (160/d)
              </button>
            </div>
          </div>

          @let res = econ();
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <!-- Controls Column -->
            <div class="lg:col-span-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
              <!-- Config Selector -->
              <div class="flex flex-col gap-2">
                <span class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Hardware Configuration
                </span>
                <div class="flex flex-col gap-2" role="group" aria-label="Hardware configuration">
                  @for (cfg of configOptions; track cfg.id) {
                    <button
                      type="button"
                      [attr.data-testid]="'econ-config-' + cfg.id"
                      [attr.aria-pressed]="configId() === cfg.id"
                      (click)="selectConfig(cfg.id)"
                      class="w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      [class]="
                        configId() === cfg.id
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface text-on-surface border-outline-variant hover:border-primary'
                      "
                    >
                      <span class="font-label text-label-md">{{ cfg.label }}</span>
                      <span class="font-label text-label-sm tabular-nums shrink-0">
                        {{ cfg.deployedCapex | currency:'USD':'symbol':'1.0-0' }}
                      </span>
                    </button>
                  }
                </div>
              </div>

              <!-- Route Density Selector -->
              <div class="flex flex-col gap-2 pt-2 border-t border-outline-variant/70">
                <span class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Metro Route Density (Field Ops + Commissary)
                </span>
                <div class="grid grid-cols-3 gap-2" role="group" aria-label="Metro route density">
                  @for (rt of routeOptions; track rt.id) {
                    <button
                      type="button"
                      [attr.data-testid]="'econ-route-' + rt.id"
                      [attr.aria-pressed]="routeDensity() === rt.id"
                      (click)="routeDensity.set(rt.id)"
                      class="px-2.5 py-2.5 rounded-xl border text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      [class]="
                        routeDensity() === rt.id
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface text-on-surface border-outline-variant hover:border-primary'
                      "
                    >
                      <span class="font-headline text-title-sm block tabular-nums">{{ rt.id }}</span>
                      <span
                        class="font-label text-[11px] block tabular-nums mt-0.5"
                        [class]="routeDensity() === rt.id ? 'text-on-primary/80' : 'text-on-surface-variant'"
                      >
                        {{ rt.annualFieldOps | currency:'USD':'symbol':'1.0-0' }}/yr
                      </span>
                    </button>
                  }
                </div>
                <span class="font-body text-label-sm text-on-surface-variant">
                  {{ res.route.label }} — {{ res.route.description }}
                </span>
              </div>

              <!-- Daily Cups Slider -->
              <div class="flex flex-col gap-2 pt-2 border-t border-outline-variant/70">
                <div class="flex items-baseline justify-between gap-2">
                  <label for="econ-daily-cups" class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Steady-State Daily Volume
                  </label>
                  <span class="font-headline text-title-md text-primary tabular-nums" data-testid="econ-cups-display">
                    {{ dailyCups() }} cups / day
                  </span>
                </div>
                <input
                  id="econ-daily-cups"
                  data-testid="econ-cups-slider"
                  type="range"
                  min="40"
                  max="240"
                  step="2"
                  [value]="dailyCups()"
                  (input)="onDailyCupsInput($event)"
                  class="w-full accent-primary cursor-pointer"
                />
                <div class="flex justify-between font-label text-[11px] text-on-surface-variant tabular-nums">
                  <span>40 / day</span>
                  <span>140 baseline</span>
                  <span>240 / day</span>
                </div>
              </div>

              <!-- Venue Rev-Share Slider -->
              <div class="flex flex-col gap-2 pt-2 border-t border-outline-variant/70">
                <div class="flex items-baseline justify-between gap-2">
                  <label for="econ-rev-share" class="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Venue Revenue Share
                  </label>
                  <span class="font-headline text-title-md text-primary tabular-nums">
                    {{ venueRevSharePct() }}%
                  </span>
                </div>
                <input
                  id="econ-rev-share"
                  data-testid="econ-revshare-slider"
                  type="range"
                  min="0"
                  max="20"
                  step="1"
                  [value]="venueRevSharePct()"
                  (input)="onRevShareInput($event)"
                  class="w-full accent-primary cursor-pointer"
                />
                <div class="flex justify-between font-label text-[11px] text-on-surface-variant tabular-nums">
                  <span>0% Amenity</span>
                  <span>12% Hospital</span>
                  <span>15% Standard</span>
                  <span>20% High</span>
                </div>
              </div>
            </div>

            <!-- Live Results Column -->
            <div class="lg:col-span-7 flex flex-col gap-gutter-md">
              <!-- Top 4 Hero Financial Readouts -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-1">
                  <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
                    Steady-State Annual EBITDA
                  </span>
                  <span
                    class="font-headline text-headline-lg tabular-nums"
                    [class]="res.annualEbitda >= 0 ? 'text-primary' : 'text-error'"
                    data-testid="econ-ebitda-output"
                  >
                    {{ res.annualEbitda | currency:'USD':'symbol':'1.0-0' }}
                  </span>
                  <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {{ res.ebitdaMarginPct | number:'1.1-1' }}% Fully-Loaded Margin · Year-1 (75% ramp): {{ res.year1Ebitda | currency:'USD':'symbol':'1.0-0' }}
                  </span>
                </div>

                <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-1">
                  <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
                    Payback Period (w/ 75% Yr-1 Ramp)
                  </span>
                  <span class="font-headline text-headline-lg text-primary tabular-nums" data-testid="econ-payback-output">
                    @if (res.paybackMonths !== null) {
                      {{ res.paybackMonths | number:'1.1-1' }} mo
                    } @else {
                      N/A
                    }
                  </span>
                  <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                    Break-Even Volume: {{ res.breakEvenCupsPerDay | number:'1.1-1' }} cups / day
                  </span>
                </div>
              </div>

              <!-- Detailed Line-Item P&L Breakdown -->
              <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3">
                <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant">
                  <span class="font-headline text-title-md text-on-surface">
                    Annual Unit P&amp;L &amp; Equipment Financing Summary
                  </span>
                  <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {{ res.config.operatingDays }} op days · Net ASP {{ res.config.netAsp | currency:'USD' }}
                  </span>
                </div>

                <dl class="divide-y divide-outline-variant/60 font-body text-body-sm">
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="text-on-surface-variant">Annual Net Revenue (98% uptime, 2% remakes)</dt>
                    <dd class="font-semibold text-on-surface tabular-nums">
                      {{ res.annualNetRevenue | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="text-on-surface-variant">
                      Blended COGS ({{ res.config.blendedCogs | currency:'USD' }}/cup incl. 4% spoilage)
                    </dt>
                    <dd class="text-on-surface-variant tabular-nums">
                      -{{ res.annualCogs | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="font-medium text-on-surface">
                      Annual Gross Profit ({{ res.grossMarginPct | number:'1.1-1' }}% Gross Margin)
                    </dt>
                    <dd class="font-semibold text-primary tabular-nums">
                      {{ res.annualGrossProfit | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="text-on-surface-variant">Venue Revenue Share ({{ venueRevSharePct() }}%)</dt>
                    <dd class="text-on-surface-variant tabular-nums">
                      -{{ res.annualVenueRent | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="text-on-surface-variant">Payment Processing (2.6% + $0.08/cup)</dt>
                    <dd class="text-on-surface-variant tabular-nums">
                      -{{ res.annualProcessingCost | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                  <div class="py-2 flex items-center justify-between gap-4">
                    <dt class="text-on-surface-variant">
                      Fixed OpEx (Field Ops {{ res.route.id }}, Utilities, 6% Maint., Telecom, NOC)
                    </dt>
                    <dd class="text-on-surface-variant tabular-nums">
                      -{{ res.annualFixedOpEx | currency:'USD':'symbol':'1.0-0' }}
                    </dd>
                  </div>
                </dl>

                <!-- Equipment Financing & Section 179 Strip -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-3 mt-1 border-t border-outline-variant">
                  <div>
                    <span class="font-label text-label-sm text-on-surface-variant block">
                      60-Mo Lease (11.5% APR)
                    </span>
                    <span class="font-headline text-title-md text-on-surface tabular-nums">
                      {{ res.monthlyLeasePayment | currency:'USD':'symbol':'1.0-0' }} / mo
                    </span>
                  </div>
                  <div>
                    <span class="font-label text-label-sm text-on-surface-variant block">
                      Monthly Free Cash Flow
                    </span>
                    <span
                      class="font-headline text-title-md tabular-nums"
                      [class]="res.monthlyFreeCashFlow >= 0 ? 'text-primary' : 'text-error'"
                    >
                      {{ res.monthlyFreeCashFlow | currency:'USD':'symbol':'1.0-0' }} / mo
                    </span>
                  </div>
                  <div>
                    <span class="font-label text-label-sm text-on-surface-variant block">
                      Est. Sec. 179 Shield (21%)
                    </span>
                    <span class="font-headline text-title-md text-copper tabular-nums">
                      {{ res.section179TaxShield | currency:'USD':'symbol':'1.0-0' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Itemized 13-Subsystem Hardware BOM Table -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-2 mb-gutter-lg">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Hardware Bill of Materials · 28.5% Scale Cost-Down
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface">
            13-Subsystem Itemized BOM: Pilot vs. 50+ Scale vs. Core-3
          </h2>
          <p class="font-body text-body-sm text-on-surface-variant">
            One-time NRE (UL 751 Ed. 9, NSF/ANSI 25, NAMA lab testing, tooling, and software) is
            capitalized at the corporate level rather than loaded into marginal unit CapEx.
          </p>
        </div>

        <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  <th class="py-3.5 px-4">#</th>
                  <th class="py-3.5 px-4">Subsystem</th>
                  <th class="py-3.5 px-4 text-right">Flagship Pilot (1–5)</th>
                  <th class="py-3.5 px-4 text-right text-primary">Flagship Scale (50+)</th>
                  <th class="py-3.5 px-4 text-right">Core-3 Scale (50+)</th>
                  <th class="py-3.5 px-4">Commercial Benchmark / Spec</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                @for (row of bomRows; track row.code) {
                  <tr>
                    <td class="py-3 px-4 font-label text-label-sm text-copper tabular-nums">{{ row.code }}</td>
                    <td class="py-3 px-4 font-medium text-on-surface">{{ row.subsystem }}</td>
                    <td class="py-3 px-4 text-right tabular-nums">
                      {{ row.flagshipPilot | currency:'USD':'symbol':'1.0-0' }}
                    </td>
                    <td class="py-3 px-4 text-right tabular-nums font-semibold text-primary bg-primary/5">
                      {{ row.flagshipScale | currency:'USD':'symbol':'1.0-0' }}
                    </td>
                    <td class="py-3 px-4 text-right tabular-nums">
                      @if (row.core3Scale !== null) {
                        {{ row.core3Scale | currency:'USD':'symbol':'1.0-0' }}
                      } @else {
                        <span class="text-on-surface-variant/75">Phase 2 Bolt-On</span>
                      }
                    </td>
                    <td class="py-3 px-4 leading-snug">{{ row.specNote }}</td>
                  </tr>
                }
              </tbody>
              <tfoot class="border-t-2 border-outline-variant font-label text-label-md bg-surface-container-low/60">
                <tr>
                  <td class="py-3 px-4"></td>
                  <td class="py-3 px-4 font-semibold text-on-surface">Modeled Factory Hardware BOM</td>
                  <td class="py-3 px-4 text-right tabular-nums font-semibold">$171,000</td>
                  <td class="py-3 px-4 text-right tabular-nums font-semibold text-primary bg-primary/5">$122,247</td>
                  <td class="py-3 px-4 text-right tabular-nums font-semibold">$98,897</td>
                  <td class="py-3 px-4 font-body text-label-sm text-on-surface-variant">28.5% hardware cost-down at 50+ scale</td>
                </tr>
                <tr class="border-t border-outline-variant/70">
                  <td class="py-3 px-4"></td>
                  <td class="py-3 px-4 text-on-surface-variant">Site Landing, Freight, Utility Tie-In &amp; Permit</td>
                  <td class="py-3 px-4 text-right tabular-nums">$13,500</td>
                  <td class="py-3 px-4 text-right tabular-nums bg-primary/5">$13,500</td>
                  <td class="py-3 px-4 text-right tabular-nums">$10,500</td>
                  <td class="py-3 px-4 font-body text-label-sm text-on-surface-variant">$8K hospital/office to $25K+ airside airport</td>
                </tr>
                <tr class="border-t border-outline-variant bg-primary/10">
                  <td class="py-3.5 px-4"></td>
                  <td class="py-3.5 px-4 font-headline text-title-sm text-on-surface">All-In Deployed Unit CapEx</td>
                  <td class="py-3.5 px-4 text-right tabular-nums font-headline text-title-sm text-on-surface">$184,500</td>
                  <td class="py-3.5 px-4 text-right tabular-nums font-headline text-title-sm text-primary">$135,747</td>
                  <td class="py-3.5 px-4 text-right tabular-nums font-headline text-title-sm text-on-surface">$109,397</td>
                  <td class="py-3.5 px-4 font-body text-label-sm text-on-surface">Core-3 Pilot Deployed CapEx = $148,700</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      <!-- 5 Venue Archetypes P&L & Contracting Guardrails -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div class="max-w-3xl flex flex-col gap-2 mb-gutter-lg">
            <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
              Site Selection &amp; Contracting Strategy
            </span>
            <h2 class="font-headline text-headline-lg text-on-surface">
              Five Commercial Venue Archetypes (Flagship Scale)
            </h2>
          </div>

          <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden mb-gutter-lg">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[840px]">
                <thead>
                  <tr class="border-b border-outline-variant bg-surface-container-low/70 font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                    <th class="py-3.5 px-4">Venue Archetype</th>
                    <th class="py-3.5 px-4">Cups / Days</th>
                    <th class="py-3.5 px-4">Net ASP</th>
                    <th class="py-3.5 px-4">Rev-Share / MAG</th>
                    <th class="py-3.5 px-4 text-right">Net Revenue</th>
                    <th class="py-3.5 px-4 text-right">Annual EBITDA</th>
                    <th class="py-3.5 px-4 text-right">Margin</th>
                    <th class="py-3.5 px-4 text-right">Payback</th>
                    <th class="py-3.5 px-4 text-right">5-Yr IRR</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/70 font-body text-body-sm text-on-surface-variant">
                  @for (v of venues; track v.archetype) {
                    <tr [class]="v.archetype.includes('Hospital') ? 'bg-primary/5 text-on-surface' : ''">
                      <td class="py-3.5 px-4">
                        <span class="font-headline text-title-sm text-on-surface block">{{ v.archetype }}</span>
                        @if (v.highlight) {
                          <span class="font-label text-[11px] text-copper">{{ v.highlight }}</span>
                        }
                      </td>
                      <td class="py-3.5 px-4 tabular-nums whitespace-nowrap">{{ v.dailyCupsAndDays }}</td>
                      <td class="py-3.5 px-4 tabular-nums">{{ v.netAsp }}</td>
                      <td class="py-3.5 px-4 tabular-nums whitespace-nowrap">{{ v.rentStructure }}</td>
                      <td class="py-3.5 px-4 text-right tabular-nums">{{ v.annualNetRevenue }}</td>
                      <td class="py-3.5 px-4 text-right tabular-nums font-semibold text-primary">
                        {{ v.annualEbitda }}
                      </td>
                      <td class="py-3.5 px-4 text-right tabular-nums">{{ v.ebitdaMargin }}</td>
                      <td class="py-3.5 px-4 text-right tabular-nums font-medium text-on-surface">
                        {{ v.paybackWithRamp }}
                      </td>
                      <td class="py-3.5 px-4 text-right tabular-nums font-semibold text-copper">
                        {{ v.fiveYearIrr }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-copper">
                Why 24/7 Hospitals Lead Phase 1
              </span>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Major medical centers run 365 active days with captive overnight clinicians, clean
                10–12% revenue-share contracts, and far faster permitting than airside airports—
                delivering a 14.1-month modeled payback and 95.1% 5-year IRR.
              </p>
            </div>
            <div class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-copper">
                Airside Airport Contracting Guardrails
              </span>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Airside concourses yield $264K annual EBITDA (9.7-mo payback), but require
                negotiating percentage-only pilot rent (or terminal-remodel MAG abatement), early
                49 CFR Part 23 ACDBE joint ventures, and airside route-driver badging lead times.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3-Phase Commercial Rollout Blueprint -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="max-w-3xl flex flex-col gap-2 mb-gutter-xl">
          <span class="font-label text-label-sm uppercase tracking-wider text-secondary">
            Disciplined Commercial Execution
          </span>
          <h2 class="font-headline text-headline-lg text-on-surface">
            Three-Phase Modular Rollout Roadmap
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          @for (phase of rolloutPhases; track phase.phase) {
            <article class="rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-3">
              <div class="flex items-baseline justify-between gap-2 pb-2 border-b border-outline-variant/70">
                <span class="font-label text-label-sm font-semibold text-copper uppercase">
                  {{ phase.phase }} · {{ phase.timeline }}
                </span>
                <span class="font-label text-label-sm text-secondary">{{ phase.fleetScale }}</span>
              </div>
              <h3 class="font-headline text-title-md text-on-surface">{{ phase.title }}</h3>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed">
                {{ phase.summary }}
              </p>
              <ul class="flex flex-col gap-2 pt-2 mt-auto border-t border-outline-variant/60">
                @for (m of phase.milestones; track m) {
                  <li class="flex items-start gap-2 font-body text-body-sm text-on-surface leading-snug">
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </mat-icon>
                    <span>{{ m }}</span>
                  </li>
                }
              </ul>
            </article>
          }
        </div>

        <!-- Partner CTA & Chapter Navigation -->
        <div class="mt-gutter-xl rounded-2xl border border-outline-variant bg-primary text-on-primary p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div class="max-w-2xl flex flex-col gap-2">
            <span class="font-label text-label-sm uppercase tracking-wider text-on-primary/80">
              Venue, Hospital &amp; Airport Deployment Partnerships
            </span>
            <h2 class="font-headline text-headline-md text-on-primary">
              Bring a ZoeBrew Automated Café Pavilion to Your Property.
            </h2>
            <p class="font-body text-body-md text-on-primary/85 leading-relaxed">
              Request our site MEP specification sheet, HACCP permitting package, or metro cluster
              deployment terms for medical centers, transit hubs, universities, and airside
              concourses.
            </p>
          </div>
          <a
            routerLink="/contact"
            class="inline-flex items-center justify-center gap-2 px-gutter-xl py-3.5 rounded-full bg-surface text-primary hover:bg-surface-container font-label text-label-md shrink-0 transition-colors"
          >
            <span>Request Deployment Package</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
          <a
            routerLink="/technology/safety-mep"
            class="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">arrow_back</mat-icon>
            <span>Previous: Safety, Hygiene &amp; MEP</span>
          </a>
          <a
            routerLink="/technology/infographic"
            class="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md transition-colors"
          >
            <span>Next: Interactive Pavilion Infographic</span>
            <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class TechnologyEconomics {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'Technology', path: '/technology'},
    {label: 'Economics & Rollout'},
  ];

  readonly configOptions = Object.values(PAVILION_CONFIGS);
  readonly routeOptions = Object.values(ROUTE_DENSITIES);
  readonly bomRows = BOM_SUBSYSTEMS;
  readonly venues = VENUE_ARCHETYPES;
  readonly rolloutPhases = ROLLOUT_PHASES;

  readonly configId = signal<PavilionConfigId>('flagship-scale');
  readonly routeDensity = signal<RouteDensityId>('1:6');
  readonly dailyCups = signal<number>(140);
  readonly venueRevSharePct = signal<number>(15);

  readonly econ = computed(() =>
    calculatePavilionEconomics({
      configId: this.configId(),
      routeDensity: this.routeDensity(),
      dailyCups: this.dailyCups(),
      venueRevSharePct: this.venueRevSharePct(),
    }),
  );

  selectConfig(id: PavilionConfigId): void {
    this.configId.set(id);
    this.dailyCups.set(PAVILION_CONFIGS[id].defaultDailyCups);
  }

  applyPreset(
    config: PavilionConfigId,
    route: RouteDensityId,
    cups: number,
    revShare: number,
  ): void {
    this.configId.set(config);
    this.routeDensity.set(route);
    this.dailyCups.set(cups);
    this.venueRevSharePct.set(revShare);
  }

  onDailyCupsInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (!Number.isNaN(value)) {
      this.dailyCups.set(value);
    }
  }

  onRevShareInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (!Number.isNaN(value)) {
      this.venueRevSharePct.set(value);
    }
  }
}
