import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {VisitSubnav} from '../../shared/visit-subnav';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {BreadcrumbItem} from '../../data/navigation-data';
import {ZOEBREW_IMAGES} from '../../data/zoebrew-data';
import {
  BUSINESS_ADVANTAGES,
  CENTRALIZED_OPERATIONS_METRICS,
  DAYPART_MOMENTS,
  KIOSK_BRAND_SWATCHES,
  KIOSK_DESIGN_ELEMENTS,
  KIOSK_FOOTPRINT_SYSTEMS,
  KIOSK_FORMATS,
  KIOSK_IMAGES,
  KioskFormatId,
  MOBILE_APP_FEATURES,
  ORDERING_CHANNELS,
  OrderingChannelId,
  PRODUCTION_CATEGORIES,
  ProductionCategoryId,
  getKioskFormat,
  getOrderingChannel,
  getProductionCategory,
} from '../../data/kiosk-data';

@Component({
  selector: 'app-kiosk',
  imports: [RouterLink, MatIconModule, EditorialImage, VisitSubnav, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- 1. Hero & Concept Overview -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
        <div class="mb-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
        </div>
        <div class="mb-gutter-lg">
          <app-visit-subnav />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-md text-secondary">
                <span>Visit Us</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>24/7 Automated Drive-Through</span>
              </div>

              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Exceptional Beverages. Available Around the Clock.
              </h1>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-prose">
                ZoeBrew is reimagining the traditional beverage café through a network of compact,
                fully automated, 24/7 drive-through beverage kiosks. Customers never need to leave
                their vehicles—order ahead in the ZoeBrew app or at the outdoor touchscreen and
                collect directly from a secure pickup window.
              </p>

              <p class="font-headline text-title-lg text-copper text-pretty">
                We are not building traditional coffee shops. We are building a new generation of compact beverage destinations.
              </p>
            </div>

            <div class="flex flex-col gap-gutter-md pt-gutter-sm">
              <div class="flex flex-wrap items-center gap-gutter-md">
                <a
                  routerLink="/contact"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
                >
                  <span class="font-label text-label-lg">Site &amp; Partnership Inquiries</span>
                  <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                </a>
                <a
                  routerLink="/menu"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                >
                  <span class="font-label text-label-lg">Explore Full Menu</span>
                </a>
              </div>

              <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
                <span>100% Drive-Through</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>Open 24 Hours</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>Mobile App &amp; Touchscreen Terminal</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>100% Non-Alcoholic</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div class="flex-1 min-h-72 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/10] lg:aspect-auto">
              <app-editorial-image
                [src]="kioskImages.exteriorHero"
                alt="Architectural dusk view of an ultra-compact ZoeBrew 24/7 automated drive-through micro-kiosk in botanical green and brushed copper beside a sedan in the pickup lane"
                loading="eager"
              />
            </div>
            <div class="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant">
              <span>Architectural Concept · Ultra-Compact Micro-Kiosk</span>
              <span class="text-secondary">Vehicle-Accessible Pickup Window</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. The Customer Experience & Mobile App -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm max-w-2xl">
              <span class="font-label text-label-md text-secondary">The Customer Experience</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Two Effortless Ways to Order Without Leaving Your Car.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Designed around speed, clarity, and simplicity—whether you place your order two miles
                away in the ZoeBrew app or drive straight up to the illuminated outdoor touchscreen.
              </p>
            </div>

            <!-- Interactive Channel Switcher -->
            <div
              class="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container-lowest border border-outline-variant self-start lg:self-auto shrink-0"
              role="tablist"
              aria-label="Choose ordering experience"
            >
              @for (channel of orderingChannels; track channel.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="selectedChannelId() === channel.id"
                  (click)="selectChannel(channel.id)"
                  class="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  [class]="
                    selectedChannelId() === channel.id
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  "
                >
                  <mat-icon class="text-body-md" aria-hidden="true">
                    {{ channel.id === 'app' ? 'smartphone' : 'touch_app' }}
                  </mat-icon>
                  <span>{{ channel.label }}</span>
                </button>
              }
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <!-- Left: Numbered Step-by-Step Flow -->
            <div class="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div class="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline-variant">
                <span class="font-label text-label-sm text-copper">
                  {{ activeChannel().optionLabel }}
                </span>
                <h3 class="font-headline text-headline-md text-on-surface">
                  {{ activeChannel().headline }}
                </h3>
                <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {{ activeChannel().summary }}
                </p>
              </div>

              <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
                @for (step of activeChannel().steps; track step.number) {
                  <li class="flex items-start gap-gutter-sm pb-gutter-sm border-b border-outline-variant/60">
                    <span class="font-headline text-title-md text-primary tabular-nums shrink-0 pt-0.5">
                      {{ step.number }}
                    </span>
                    <div class="flex flex-col gap-0.5 min-w-0">
                      <span class="font-headline text-title-sm text-on-surface">{{ step.title }}</span>
                      <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                        {{ step.detail }}
                      </span>
                    </div>
                  </li>
                }
              </ol>

              <div class="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">verified</mat-icon>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ activeChannel().highlightNote }}
                </p>
              </div>
            </div>

            <!-- Right: ZoeBrew Mobile App & Interface Preview -->
            <div class="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div class="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
                <div class="aspect-[16/10] w-full bg-surface-container overflow-hidden">
                  <app-editorial-image
                    [src]="brandImages.heroDrinkFlight"
                    alt="Freshly prepared ZoeBrew iced coffee, ceremonial matcha, boba milk tea, and botanical refresher spread ready for mobile or kiosk pickup"
                  />
                </div>
                <div class="p-gutter-lg flex flex-col gap-gutter-md">
                  <div class="flex flex-col gap-gutter-xs">
                    <span class="font-label text-label-sm text-secondary">The ZoeBrew Mobile App</span>
                    <h3 class="font-headline text-title-lg text-on-surface">
                      Reorder Your Daily Ritual in a Few Taps.
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                      The ZoeBrew mobile app serves as the central guest interface—connecting saved
                      customizations, nearby kiosks, loyalty rewards, and live order updates.
                    </p>
                  </div>

                  <ul class="grid grid-cols-1 gap-2 pt-gutter-sm border-t border-outline-variant">
                    @for (feature of mobileAppFeatures; track feature) {
                      <li class="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant">
                        <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">check</mat-icon>
                        <span>{{ feature }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. The Automated Kiosk Footprint & 6-Category Beverage Production -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div class="lg:col-span-6 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[16/10] lg:aspect-auto min-h-72">
            <app-editorial-image
              [src]="kioskImages.automationInterior"
              alt="Inside a ZoeBrew automated beverage preparation bay with precision espresso modules, refrigerated botanicals, cold brew taps, and ceremonial matcha whisking system"
            />
          </div>

          <div class="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm">
              <span class="font-label text-label-md text-secondary">Purpose-Built Footprint</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Engineered for Compact Precision &amp; Parallel Speed.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Without a dining room or conventional front counter, every square foot inside a
                ZoeBrew kiosk is dedicated to cold-chain freshness, automated food safety, and
                parallel beverage fulfillment—routing espresso, tea, matcha, smoothies, and
                botanicals concurrently to keep vehicle wait times low.
              </p>
            </div>

            <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
              <span class="font-label text-label-sm text-on-surface">
                13 Integrated Kiosk Subsystems
              </span>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-2">
                @for (system of footprintSystems; track system) {
                  <li class="flex items-start gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                    <span aria-hidden="true" class="text-copper font-semibold">·</span>
                    <span>{{ system }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>

        <!-- Automated Beverage Production Interactive Explorer -->
        <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div class="flex flex-col gap-gutter-xs max-w-3xl">
            <span class="font-label text-label-md text-copper">Automated Beverage Production</span>
            <h3 class="font-headline text-headline-md text-on-surface">
              Tailored Automation Across Every Drink Category.
            </h3>
            <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              Not every beverage requires the same degree of automation. Our preparation architecture
              automates repetitive dosing, brewing, and blending while preserving culinary quality,
              consistency, and food safety.
            </p>
          </div>

          <div
            class="flex flex-wrap items-center gap-gutter-xs pt-gutter-sm border-t border-outline-variant"
            role="tablist"
            aria-label="Automated beverage production categories"
          >
            @for (category of productionCategories; track category.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="selectedProductionId() === category.id"
                (click)="selectProduction(category.id)"
                class="px-gutter-md py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class]="
                  selectedProductionId() === category.id
                    ? 'bg-primary text-on-primary border border-primary'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                "
              >
                {{ category.label }}
              </button>
            }
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg pt-gutter-sm">
            <div class="lg:col-span-5 flex flex-col gap-gutter-sm">
              <h4 class="font-headline text-title-lg text-primary">
                {{ activeProduction().headline }}
              </h4>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                {{ activeProduction().summary }}
              </p>
              <div class="mt-gutter-xs rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md">
                <span class="font-label text-label-sm text-secondary block mb-1">
                  Quality &amp; Consistency Balance
                </span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ activeProduction().automationBalance }}
                </p>
              </div>
            </div>

            <div class="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span class="font-label text-label-sm text-on-surface">
                Dedicated Station Equipment
              </span>
              <ul class="divide-y divide-outline-variant/60 border-t border-outline-variant/60">
                @for (equip of activeProduction().equipment; track equip; let i = $index) {
                  <li class="py-2.5 flex items-baseline gap-gutter-md">
                    <span class="font-label text-label-sm text-copper tabular-nums shrink-0">
                      0{{ i + 1 }}
                    </span>
                    <span class="font-body text-body-sm md:text-body-md text-on-surface">
                      {{ equip }}
                    </span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <!-- Parallel Fulfillment Speed Strip -->
          <div class="pt-gutter-md border-t border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div class="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs font-label text-label-sm text-on-surface">
              <span>Parallel Order Routing</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Accurate Customization</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Minimal Vehicle Wait</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Data-Measured Prep Times</span>
            </div>
            <span class="font-body text-body-sm text-on-surface-variant">
              Optimized continuously using actual operating data rather than arbitrary promises.
            </span>
          </div>
        </div>
      </section>

      <!-- 4. 24/7 Operating Model & Standardized Kiosk Configurations -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <!-- 24/7 Rhythm -->
          <div class="flex flex-col gap-gutter-lg">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs max-w-2xl">
                <span class="font-label text-label-md text-secondary">The 24/7 Operating Model</span>
                <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                  Open Every Hour Cravings Strike.
                </h2>
              </div>
              <p class="font-body text-body-sm md:text-body-md text-on-surface-variant max-w-md text-pretty">
                Continuous availability supported by remote monitoring, scheduled replenishment,
                automated alerts, and built-in sanitation, maintenance, and regulatory compliance.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              @for (moment of dayparts; track moment.label) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1">
                  <div class="flex items-baseline justify-between gap-gutter-sm">
                    <span class="font-headline text-title-md text-on-surface">{{ moment.label }}</span>
                    <span class="font-label text-label-sm text-copper tabular-nums">{{ moment.window }}</span>
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant">{{ moment.featured }}</p>
                </div>
              }
            </div>
          </div>

          <!-- Standardized 3-Tier Kiosk Architecture -->
          <div class="pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-lg">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs max-w-2xl">
                <span class="font-label text-label-md text-copper">Compact Kiosk Architecture</span>
                <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                  Three Standardized Configurations Built to Scale.
                </h2>
              </div>

              <div
                class="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container-lowest border border-outline-variant self-start md:self-auto"
                role="tablist"
                aria-label="Select kiosk format configuration"
              >
                @for (format of kioskFormats; track format.id) {
                  <button
                    type="button"
                    role="tab"
                    [attr.aria-selected]="selectedFormatId() === format.id"
                    (click)="selectFormat(format.id)"
                    class="px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                    [class]="
                      selectedFormatId() === format.id
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    "
                  >
                    {{ format.name }}
                  </button>
                }
              </div>
            </div>

            <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              <div class="lg:col-span-5 flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-secondary">Standardized Operating Unit</span>
                  <h3 class="font-headline text-headline-md text-primary">{{ activeFormat().name }}</h3>
                  <p class="font-body text-body-md text-on-surface-variant text-pretty">
                    {{ activeFormat().tagline }}
                  </p>
                </div>

                <dl class="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                  <div class="flex flex-col gap-0.5">
                    <dt class="font-label text-label-sm text-on-surface-variant">Footprint Profile</dt>
                    <dd class="font-body text-body-md font-medium text-on-surface">{{ activeFormat().footprintProfile }}</dd>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <dt class="font-label text-label-sm text-on-surface-variant">Menu Scope</dt>
                    <dd class="font-body text-body-md font-medium text-on-surface">{{ activeFormat().menuScope }}</dd>
                  </div>
                  <div class="flex flex-col gap-0.5">
                    <dt class="font-label text-label-sm text-on-surface-variant">Ideal Site Profile</dt>
                    <dd class="font-body text-body-md font-medium text-on-surface">{{ activeFormat().idealSite }}</dd>
                  </div>
                </dl>
              </div>

              <div class="lg:col-span-7 flex flex-col justify-between gap-gutter-md lg:pl-gutter-lg lg:border-l border-outline-variant">
                <div class="flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-on-surface">Configuration Highlights</span>
                  <ul class="flex flex-col gap-gutter-sm">
                    @for (item of activeFormat().highlights; track item) {
                      <li class="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant">
                        <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">check_circle</mat-icon>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span class="font-body text-body-sm text-on-surface-variant">
                    Engineered for predictable deployment, streamlined serviceability, and multi-market expansion.
                  </span>
                  <a
                    routerLink="/contact"
                    class="font-label text-label-md text-primary hover:text-secondary underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                  >
                    Discuss Site Requirements
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Physical Brand Experience & Centralized Operations -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <!-- Left: Exterior Design & Brand Identity -->
          <div class="lg:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-md text-copper">Physical Design &amp; Identity</span>
                <h2 class="font-headline text-headline-md text-primary">
                  Unmistakably ZoeBrew on Every Corner.
                </h2>
                <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  Even within a compact drive-through footprint, every kiosk carries the warmth,
                  materiality, and architectural poise of a luxury modern beverage house.
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                @for (swatch of brandSwatches; track swatch.name) {
                  <div class="flex items-center gap-gutter-sm py-2 border-b border-outline-variant/60">
                    <span
                      class="w-7 h-7 rounded-md shrink-0"
                      [class]="swatch.swatchClass"
                      aria-hidden="true"
                    ></span>
                    <div class="flex flex-col min-w-0">
                      <span class="font-label text-label-sm text-on-surface">{{ swatch.name }}</span>
                      <span class="font-label text-label-sm text-on-surface-variant tabular-nums">{{ swatch.hex }}</span>
                    </div>
                  </div>
                }
              </div>

              <ul class="flex flex-col gap-2 pt-gutter-xs">
                @for (element of designElements; track element) {
                  <li class="flex items-start gap-gutter-xs font-body text-body-sm text-on-surface-variant">
                    <span aria-hidden="true" class="text-primary font-semibold">·</span>
                    <span>{{ element }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <!-- Right: Centralized Operations Platform -->
          <div class="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-md text-secondary">Automated Operations &amp; Management</span>
                <h2 class="font-headline text-headline-md text-primary">
                  One Centralized Platform Across the Entire Kiosk Network.
                </h2>
                <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  Rather than managing each site as an isolated storefront, every ZoeBrew kiosk
                  reports operational data into a unified fleet platform that automatically flags
                  low inventory, equipment faults, and sanitation schedules for remote operators.
                </p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-sm border-t border-outline-variant">
                @for (group of operationsMetrics; track group.category) {
                  <div class="flex flex-col gap-gutter-sm">
                    <h3 class="font-headline text-title-sm text-on-surface">{{ group.category }}</h3>
                    <ul class="flex flex-col gap-2">
                      @for (metric of group.items; track metric) {
                        <li class="font-body text-body-sm text-on-surface-variant leading-snug">
                          {{ metric }}
                        </li>
                      }
                    </ul>
                  </div>
                }
              </div>
            </div>

            <div class="pt-gutter-md border-t border-outline-variant font-label text-label-sm text-on-surface-variant">
              Built for scalable multi-unit oversight, proactive maintenance, and food-safety compliance.
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Business Model Advantages -->
      <section class="bg-surface-container-low border-t border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-secondary">Business Model Objectives</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Why the Automated Kiosk Model Scales Differently.
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            @for (adv of businessAdvantages; track adv.index) {
              <article class="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline-variant">
                <span class="font-headline text-title-md text-copper tabular-nums">{{ adv.index }}.</span>
                <h3 class="font-headline text-title-lg text-on-surface">{{ adv.title }}</h3>
                <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {{ adv.summary }}
                </p>
              </article>
            }
          </div>

          <p class="font-body text-body-sm text-on-surface-variant max-w-3xl pt-gutter-md border-t border-outline-variant text-pretty">
            Note: These are business-model objectives rather than guaranteed savings. Equipment
            capital, preventive maintenance, replenishment staffing, real estate site costs, and
            cold-chain ingredient handling are all integral components of the operating financial model.
          </p>
        </div>
      </section>

      <!-- 7. Closing Vision Banner -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="rounded-2xl bg-primary text-on-primary p-gutter-xl md:p-section-sm flex flex-col items-center text-center gap-gutter-md">
          <span class="font-label text-label-md text-on-primary-container tracking-widest uppercase">
            ZoeBrew · Brewing Life.
          </span>
          <h2 class="font-display text-display-md-mobile md:text-display-md text-on-primary max-w-3xl text-balance">
            The Modern Beverage House. Reimagined.
          </h2>
          <p class="font-body text-body-md md:text-body-lg text-on-primary-container max-w-2xl text-pretty">
            Beautifully crafted beverages. Intelligently automated. Available around the clock.
            No traditional counter wait—simply order, drive up, and enjoy.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <a
              routerLink="/contact"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-primary hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Partner With ZoeBrew</span>
              <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
            </a>
            <a
              routerLink="/visit-us/cafe"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-primary-container/40 text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Explore Our Flagship Café</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class Kiosk {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Visit Us', path: '/visit-us'},
    {label: '24/7 Drive-Through'},
  ];
  readonly kioskImages = KIOSK_IMAGES;
  readonly brandImages = ZOEBREW_IMAGES;

  readonly orderingChannels = ORDERING_CHANNELS;
  readonly footprintSystems = KIOSK_FOOTPRINT_SYSTEMS;
  readonly productionCategories = PRODUCTION_CATEGORIES;
  readonly dayparts = DAYPART_MOMENTS;
  readonly kioskFormats = KIOSK_FORMATS;
  readonly mobileAppFeatures = MOBILE_APP_FEATURES;
  readonly operationsMetrics = CENTRALIZED_OPERATIONS_METRICS;
  readonly brandSwatches = KIOSK_BRAND_SWATCHES;
  readonly designElements = KIOSK_DESIGN_ELEMENTS;
  readonly businessAdvantages = BUSINESS_ADVANTAGES;

  readonly selectedChannelId = signal<OrderingChannelId>('app');
  readonly selectedProductionId = signal<ProductionCategoryId>('coffee');
  readonly selectedFormatId = signal<KioskFormatId>('full');

  readonly activeChannel = computed(() => getOrderingChannel(this.selectedChannelId()));
  readonly activeProduction = computed(() => getProductionCategory(this.selectedProductionId()));
  readonly activeFormat = computed(() => getKioskFormat(this.selectedFormatId()));

  selectChannel(id: OrderingChannelId): void {
    this.selectedChannelId.set(id);
  }

  selectProduction(id: ProductionCategoryId): void {
    this.selectedProductionId.set(id);
  }

  selectFormat(id: KioskFormatId): void {
    this.selectedFormatId.set(id);
  }
}
