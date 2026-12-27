import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {CurrencyPipe, DecimalPipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {VisitSubnav} from '../../shared/visit-subnav';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {BreadcrumbItem} from '../../data/navigation-data';
import {KIOSK_IMAGES} from '../../data/kiosk-data';
import {
  ARCHITECTURE_LAYERS,
  AUTONOMOUS_EXECUTIVE_PILLARS,
  AUTONOMOUS_HERO_IMAGE,
  AUTONOMOUS_MENU_CATEGORIES,
  AUTOMATED_ALERTS,
  AutonomousMenuCategoryId,
  BUSINESS_ADVANTAGES,
  CAFE_FORMATS,
  COMMAND_CENTER_METRICS,
  CONTINUOUS_MONITORS,
  CafeFormatId,
  ECONOMICS_COST_DRIVERS,
  ECONOMICS_REVENUE_KPIS,
  EXPANSION_PHASES,
  FAILURE_PLAYBOOKS,
  FOOD_SAFETY_PILLARS,
  MOBILE_APP_CAPABILITIES,
  ORDER_ZB1042_TICKETS,
  OperationsDomainId,
  PAYMENT_METHODS_LIST,
  PHYSICAL_ZONES,
  PRODUCTION_STATIONS,
  SCHEDULING_SIGNALS,
  StationModuleId,
  calculatePilotEconomics,
  getAutonomousMenuCategory,
  getCafeFormat,
  getProductionStation,
} from '../../data/autonomous-cafe-data';

@Component({
  selector: 'app-autonomous-cafe',
  imports: [RouterLink, CurrencyPipe, DecimalPipe, MatIconModule, EditorialImage, VisitSubnav, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- 1. Hero & Executive Overview -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm">
        <div class="mb-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
        </div>
        <div class="mb-gutter-lg">
          <app-visit-subnav />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-center gap-gutter-md">
            <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-md text-secondary">
              <span>Visit Us</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>The Modern Beverage House</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Open 24/7</span>
            </div>

            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              The Fully Autonomous 24/7 Café.
            </h1>

            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Beautifully crafted beverages, exceptional convenience, and an entirely new café
              experience. Order by touchscreen or mobile app, pay electronically, and collect your
              freshly prepared drinks around the clock—with zero cashier and zero conventional counter.
            </p>

            <div class="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#cafe-formats"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-md" aria-hidden="true">store_mall_directory</mat-icon>
                <span class="font-label text-label-lg">Explore Café Formats</span>
              </a>
              <a
                routerLink="/contact"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <span class="font-label text-label-lg">Partner With ZoeBrew</span>
              </a>
            </div>

            <!-- In-Page Section Jump Bar -->
            <nav
              aria-label="Autonomous café page sections"
              class="pt-gutter-md mt-gutter-xs border-t border-outline-variant flex flex-wrap items-center gap-x-3 gap-y-1.5 font-label text-label-sm text-on-surface-variant"
            >
              <a href="#cafe-formats" class="hover:text-primary transition-colors whitespace-nowrap">Formats</a>
              <span aria-hidden="true" class="text-outline">·</span>
              <a href="#complete-menu" class="hover:text-primary transition-colors whitespace-nowrap">Menu</a>
              <span aria-hidden="true" class="text-outline">·</span>
              <a href="#production-brain" class="hover:text-primary transition-colors whitespace-nowrap">Production Brain</a>
              <span aria-hidden="true" class="text-outline">·</span>
              <a href="#autonomous-ops" class="hover:text-primary transition-colors whitespace-nowrap">24/7 Operations</a>
              <span aria-hidden="true" class="text-outline">·</span>
              <a href="#rollout-economics" class="hover:text-primary transition-colors whitespace-nowrap">Rollout &amp; Economics</a>
            </nav>
          </div>

          <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div class="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/9] lg:h-full lg:aspect-auto">
              <app-editorial-image
                [src]="heroImage"
                alt="ZoeBrew Fully Autonomous 24/7 Café flagship pavilion illuminated at dusk with deep botanical green fascia, brushed copper trim, glass craft stations, interactive ordering kiosk, and Pick Up bay"
                loading="eager"
              />
            </div>
            <div class="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant px-1">
              <span>Automated Ordering · Payment · Preparation · Pickup</span>
              <span class="text-copper">ZoeBrew · Brewing Life.</span>
            </div>
          </div>
        </div>

        <!-- Executive Pillars & Zoe / Brew Philosophy -->
        <div class="mt-section-sm pt-gutter-xl border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          @for (pillar of executivePillars; track pillar.index) {
            <div class="flex flex-col gap-1.5">
              <span class="font-headline text-title-md text-copper tabular-nums">{{ pillar.index }}.</span>
              <h2 class="font-headline text-title-md text-on-surface">{{ pillar.title }}</h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ pillar.detail }}</p>
            </div>
          }
        </div>

        <div class="mt-gutter-xl rounded-2xl bg-primary text-on-primary p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div class="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span class="font-label text-label-md text-on-primary-container">The ZoeBrew Philosophy</span>
            <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Beauty and Craftsmanship, Intelligently Coordinated.
            </h2>
            <p class="font-body text-body-md text-on-primary-container text-pretty">
              Traditional cafés depend on people performing repetitive counter tasks. ZoeBrew uses a
              central software platform and specialized automated beverage stations to orchestrate
              every drink from digital order to verified pickup—so the café feels welcoming,
              botanical, and effortlessly precise at any hour.
            </p>
          </div>
          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div class="rounded-xl bg-primary-container p-gutter-md flex flex-col gap-1">
              <span class="font-display text-headline-sm text-on-primary">Zoe</span>
              <p class="font-body text-body-sm text-on-primary-container text-pretty">
                Beauty, creativity, vibrant botanical color, and the feminine expression of the brand.
              </p>
            </div>
            <div class="rounded-xl bg-primary-container p-gutter-md flex flex-col gap-1">
              <span class="font-display text-headline-sm text-on-primary">Brew</span>
              <p class="font-body text-body-sm text-on-primary-container text-pretty">
                Craftsmanship, calibrated engineering, precision, and the masculine expression of the brand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Three Physical Café Formats (Section 3) -->
      <section id="cafe-formats" class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">One Platform · Three Physical Configurations</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                The ZoeBrew Café Formats.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Every location runs on the exact same central ordering, payment, menu, recipe, and
                operations platform—scaled cleanly to match pedestrian plazas, roadside lanes, or
                high-volume flagship destinations.
              </p>
            </div>

            <div
              class="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-surface-container-lowest border border-outline-variant self-start lg:self-auto shrink-0"
              role="tablist"
              aria-label="ZoeBrew café formats"
            >
              @for (format of cafeFormats; track format.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="selectedFormatId() === format.id"
                  (click)="selectFormat(format.id)"
                  class="px-gutter-md py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  [class]="
                    selectedFormatId() === format.id
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  "
                >
                  {{ format.label }}
                </button>
              }
            </div>
          </div>

          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[16/10] lg:h-full lg:aspect-auto">
                <app-editorial-image
                  [src]="activeFormat().image"
                  [alt]="activeFormat().imageAlt"
                />
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm text-copper">
                  <span>{{ activeFormat().code }}</span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span>{{ activeFormat().subtitle }}</span>
                </div>

                <h3 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
                  {{ activeFormat().title }}
                </h3>

                <p class="font-body text-body-md text-on-surface-variant text-pretty">
                  {{ activeFormat().description }}
                </p>

                <ul class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface">
                  @for (feat of activeFormat().features; track $index) {
                    <li class="flex items-start gap-2">
                      <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">check</mat-icon>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="flex flex-col gap-gutter-md pt-gutter-md border-t border-outline-variant">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-secondary">Ideal Deployment Sites</span>
                  <p class="font-body text-body-sm text-on-surface-variant">
                    {{ activeFormat().idealVenues.join(' · ') }}
                  </p>
                </div>

                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ activeFormat().orderingNote }}
                </p>

                @if (activeFormat().relatedRoute) {
                  <div>
                    <a
                      [routerLink]="activeFormat().relatedRoute"
                      class="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-copper transition-colors whitespace-nowrap"
                    >
                      <span>{{ activeFormat().relatedRouteLabel }}</span>
                      <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                    </a>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Complete 10-Category Beverage & Food Menu (Section 4) -->
      <section id="complete-menu" class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-secondary">All-Day Variety Beyond Coffee</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              The Complete Beverage Menu.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Ten distinct beverage and bakery categories give guests compelling reasons to visit
              morning, afternoon, evening, and late night. Launch starts with validated equipment
              favorites and expands seamlessly as new modules come online.
            </p>
          </div>
          <a
            routerLink="/menu"
            class="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-copper transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Full ZoeBrew Menu</span>
            <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Interactive 10-Category Selector -->
          <div
            class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5"
            role="tablist"
            aria-label="Complete autonomous café menu categories"
          >
            @for (cat of menuCategories; track cat.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="selectedMenuCategoryId() === cat.id"
                (click)="selectMenuCategory(cat.id)"
                class="w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-3 rounded-xl border text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class]="
                  selectedMenuCategoryId() === cat.id
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low'
                "
              >
                <span class="flex items-center gap-gutter-sm min-w-0">
                  <span
                    class="font-label text-label-sm tabular-nums shrink-0"
                    [class]="selectedMenuCategoryId() === cat.id ? 'text-on-primary-container' : 'text-copper'"
                  >
                    {{ cat.number }}
                  </span>
                  <span class="font-headline text-title-sm truncate">{{ cat.label }}</span>
                </span>
                <span
                  class="font-label text-label-sm tabular-nums shrink-0"
                  [class]="selectedMenuCategoryId() === cat.id ? 'text-on-primary-container' : 'text-on-surface-variant'"
                >
                  {{ cat.items.length }} items
                </span>
              </button>
            }
          </div>

          <!-- Active Category Details -->
          <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs">
              <div class="flex items-center gap-2 font-label text-label-sm text-copper">
                <span class="tabular-nums">Category {{ activeMenuCategory().number }}</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>100% Non-Alcoholic Beverage House</span>
              </div>
              <h3 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
                {{ activeMenuCategory().label }}
              </h3>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                {{ activeMenuCategory().summary }}
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-md border-t border-outline-variant">
              @for (item of activeMenuCategory().items; track $index) {
                <div class="flex items-center gap-2.5 py-2 border-b border-outline-variant/60 font-body text-body-md text-on-surface">
                  <mat-icon class="text-body-md text-copper" aria-hidden="true">local_bar</mat-icon>
                  <span>{{ item }}</span>
                </div>
              }
            </div>

            @if (activeMenuCategory().highlightNote) {
              <p class="rounded-xl bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface text-pretty">
                {{ activeMenuCategory().highlightNote }}
              </p>
            }

            <div class="pt-gutter-sm border-t border-outline-variant flex flex-col gap-1">
              <span class="font-label text-label-sm text-secondary">Launch Strategy</span>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Begin with a carefully selected menu that installed equipment can produce with 100%
                consistency, then unlock additional categories as new automation modules are added.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Digital Ordering, Mobile App & Automated Payments (Sections 5, 10, 11) -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col gap-gutter-xs max-w-2xl">
            <span class="font-label text-label-md text-secondary">No Cashier · No Traditional Queue</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Seamless Digital Ordering &amp; Payment.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Whether ordering on-site at the glowing touchscreen or ahead through the ZoeBrew
              Mobile App, every transaction feeds one unified ordering, recipe, and loyalty platform.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <!-- Walk-Up Touchscreen Journey Preview -->
            <div class="lg:col-span-5 rounded-2xl bg-primary text-on-primary p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <span class="font-label text-label-sm text-on-primary-container">Walk-Up Touchscreen Welcome</span>
                <h3 class="font-display text-headline-lg-mobile md:text-headline-md text-on-primary">
                  Welcome to ZoeBrew. What would you like today?
                </h3>
                <div class="flex flex-col gap-2.5 pt-gutter-xs">
                  <div class="px-gutter-md py-3 rounded-xl bg-surface text-primary font-label text-label-lg flex items-center justify-between">
                    <span>Start Order</span>
                    <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                  </div>
                  <div class="px-gutter-md py-3 rounded-xl border border-on-primary-container/35 text-on-primary font-label text-label-lg flex items-center justify-between">
                    <span>Scan ZoeBrew App</span>
                    <mat-icon class="text-title-md" aria-hidden="true">qr_code_2</mat-icon>
                  </div>
                  <div class="px-gutter-md py-3 rounded-xl border border-on-primary-container/35 text-on-primary font-label text-label-lg flex items-center justify-between">
                    <span>Pick Up Order</span>
                    <mat-icon class="text-title-md" aria-hidden="true">inventory</mat-icon>
                  </div>
                </div>
              </div>

              <div class="pt-gutter-md border-t border-on-primary-container/25 flex flex-col gap-2 font-body text-body-sm text-on-primary-container">
                <p>
                  Guests customize drinks with photography and live pricing, authorize payment
                  digitally, follow live preparation status on screen, and collect from the
                  designated pickup bay.
                </p>
              </div>
            </div>

            <!-- Intelligent ZoeBrew Mobile App Grid -->
            <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div class="flex flex-col gap-1">
                <span class="font-label text-label-sm text-copper">The Intelligent ZoeBrew Mobile App</span>
                <h3 class="font-headline text-headline-md text-on-surface">
                  Your Personal Gateway to Every Location.
                </h3>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                @for (cap of appCapabilities; track cap.title) {
                  <div class="flex items-start gap-gutter-sm">
                    <span class="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <mat-icon class="text-title-md" aria-hidden="true">{{ cap.icon }}</mat-icon>
                    </span>
                    <div class="flex flex-col gap-0.5 min-w-0">
                      <h4 class="font-headline text-title-sm text-on-surface">{{ cap.title }}</h4>
                      <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ cap.description }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Automated Payment Strip -->
          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
              <div class="flex flex-col gap-0.5">
                <span class="font-label text-label-sm text-secondary">100% Digital Transaction Pipeline</span>
                <h3 class="font-headline text-title-lg text-on-surface">Fully Automated Payment System</h3>
              </div>
              <span class="font-label text-label-sm text-copper">
                Orders enter production only after verified payment authorization
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-x-gutter-md gap-y-2 py-gutter-sm border-y border-outline-variant font-label text-label-md text-on-surface">
              @for (method of paymentMethods; track method; let last = $last) {
                <span>{{ method }}</span>
                @if (!last) {
                  <span aria-hidden="true" class="text-outline">·</span>
                }
              }
            </div>

            <p class="font-body text-body-sm text-on-surface-variant text-pretty">
              Sensitive payment data stays strictly with certified payment infrastructure. The
              platform natively coordinates digital receipts, automated refunds, failure handling,
              tax calculation, promotional discounts, gift balances, and loyalty rewards.
            </p>
          </div>
        </div>
      </section>

      <!-- 5. 7 Modular Production Stations & Central Production Brain (Sections 6, 7, 8, 9) -->
      <section id="production-brain" class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="flex flex-col gap-gutter-xs max-w-3xl">
          <span class="font-label text-label-md text-secondary">Modular Craft Stations · One Software Brain</span>
          <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
            Specialized Production Stations &amp; Parallel Orchestration.
          </h2>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            No single machine should try to craft every drink. ZoeBrew pairs seven specialized
            production modules with a Central Production Brain that splits complex multi-drink
            orders into parallel tracks so every beverage finishes together.
          </p>
        </div>

        <!-- 7 Modular Stations Interactive Explorer -->
        <div class="flex flex-col gap-gutter-lg">
          <div
            class="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-surface-container border border-outline-variant self-start"
            role="tablist"
            aria-label="Automated café production modules"
          >
            @for (station of productionStations; track station.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="selectedStationId() === station.id"
                (click)="selectStation(station.id)"
                class="px-3.5 py-2 rounded-xl font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class]="
                  selectedStationId() === station.id
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                "
              >
                {{ station.label }}
              </button>
            }
          </div>

          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div class="lg:col-span-7 flex flex-col gap-gutter-md">
              <span class="font-label text-label-sm text-copper">Automated Production Module</span>
              <h3 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
                {{ activeStation().title }}
              </h3>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                {{ activeStation().summary }}
              </p>

              <ul class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface">
                @for (item of activeStation().capabilities; track $index) {
                  <li class="flex items-start gap-2">
                    <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">check_circle</mat-icon>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>

              @if (activeStation().sequenceSteps) {
                <div class="rounded-xl bg-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-secondary">{{ activeStation().sequenceTitle }}</span>
                  <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-1.5 font-body text-body-sm text-on-surface">
                    @for (step of activeStation().sequenceSteps; track $index; let idx = $index) {
                      <li class="flex items-start gap-2">
                        <span class="font-label text-label-sm text-copper tabular-nums shrink-0">{{ idx + 1 }}.</span>
                        <span>{{ step }}</span>
                      </li>
                    }
                  </ol>
                </div>
              }

              <p class="font-body text-body-sm text-on-surface-variant italic">
                {{ activeStation().operationalNote }}
              </p>
            </div>

            <div class="lg:col-span-5 flex flex-col gap-gutter-sm">
              <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[4/3]">
                <app-editorial-image
                  [src]="automationInteriorImage"
                  alt="Precision stainless steel and copper automated beverage production modules inside a ZoeBrew café"
                />
              </div>
              <span class="font-label text-label-sm text-on-surface-variant">
                Modular craft architecture built for clean recipe isolation &amp; effortless expansion
              </span>
            </div>
          </div>
        </div>

        <!-- Central Production Brain + Order ZB1042 Parallel Split + Smart Cup ID -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div class="lg:col-span-7 rounded-2xl bg-primary text-on-primary p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-sm text-on-primary-container">
                Central Production Brain · Smart Cup Identification
              </span>
              <h3 class="font-display text-headline-lg-mobile md:text-headline-md text-on-primary">
                Order ZB1042 — Four Drinks Crafted in Parallel.
              </h3>
              <p class="font-body text-body-sm md:text-body-md text-on-primary-container text-pretty">
                Instead of preparing a multi-drink order one cup at a time, the ZoeBrew Order
                Management System generates four independent production tickets, prints a unique QR
                or barcode label per cup, and marks the complete order Ready only when every item
                passes verification.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              @for (ticket of orderTickets; track ticket.ticketId) {
                <div class="rounded-xl bg-primary-container p-gutter-md flex flex-col gap-1">
                  <div class="flex items-center justify-between gap-2 font-label text-label-sm text-on-primary-container tabular-nums">
                    <span>{{ ticket.ticketId }}</span>
                    <span>QR Verified</span>
                  </div>
                  <span class="font-headline text-title-md text-on-primary">{{ ticket.item }}</span>
                  <span class="font-body text-body-sm text-on-primary-container">{{ ticket.station }}</span>
                </div>
              }
            </div>

            <p class="font-body text-body-sm text-on-primary-container pt-gutter-sm border-t border-on-primary-container/25">
              For unattended collection, guests scan their QR code or enter their pickup PIN to
              release their temperature-managed compartment.
            </p>
          </div>

          <div class="lg:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div class="flex flex-col gap-gutter-sm">
              <span class="font-label text-label-sm text-copper">Intelligent Order Scheduling</span>
              <h3 class="font-headline text-headline-md text-on-surface">
                Smart Batching, Not Slow First-In Lines.
              </h3>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                Rather than strictly serial processing, the scheduler evaluates live station states
                to batch identical drinks and synchronize multi-station completion times.
              </p>
              <ul class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface">
                @for (signal of schedulingSignals; track signal) {
                  <li class="flex items-start gap-2">
                    <mat-icon class="text-body-md text-secondary mt-0.5" aria-hidden="true">schedule</mat-icon>
                    <span>{{ signal }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. 24/7 Autonomous Operations, Command Center, Food Safety & Fail-Safes (Sections 12–16) -->
      <section id="autonomous-ops" class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">Continuous Oversight · Safe-by-Design</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                24/7 Operations, Food Safety &amp; Fail-Safe Resilience.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Customer service runs autonomously around the clock while a centralized Operations
                Center monitors every machine, ingredient level, temperature log, and field service
                schedule across the entire fleet.
              </p>
            </div>

            <div
              class="inline-flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 rounded-2xl lg:rounded-full bg-surface-container-lowest border border-outline-variant self-start lg:self-auto shrink-0"
              role="tablist"
              aria-label="Autonomous operations domains"
            >
              @for (tab of operationsTabs; track tab.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="selectedOpsDomain() === tab.id"
                  (click)="selectOpsDomain(tab.id)"
                  class="px-3.5 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  [class]="
                    selectedOpsDomain() === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  "
                >
                  {{ tab.label }}
                </button>
              }
            </div>
          </div>

          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl">
            @switch (selectedOpsDomain()) {
              @case ('overnight') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
                  <div class="lg:col-span-6 flex flex-col gap-gutter-md">
                    <span class="font-label text-label-sm text-copper">Section 12 · Autonomous 24/7 Operations</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      Continuous Real-Time Self-Monitoring.
                    </h3>
                    <p class="font-body text-body-md text-on-surface-variant text-pretty">
                      If any machine becomes unavailable, the software immediately identifies
                      impacted drinks and removes them from the digital menu—so guests never pay for
                      an item the kiosk cannot craft.
                    </p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-gutter-sm border-t border-outline-variant">
                      @for (monitor of continuousMonitors; track monitor) {
                        <div class="flex items-center gap-2 font-body text-body-sm text-on-surface">
                          <mat-icon class="text-body-md text-primary" aria-hidden="true">verified</mat-icon>
                          <span>{{ monitor }}</span>
                        </div>
                      }
                    </div>
                  </div>
                  <div class="lg:col-span-6 rounded-xl bg-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-md">
                    <div class="flex flex-col gap-gutter-sm">
                      <span class="font-label text-label-sm text-secondary">Overnight Service Differentiator</span>
                      <h4 class="font-headline text-title-lg text-on-surface">
                        Honest, Freshness-First Overnight Menus.
                      </h4>
                      <p class="font-body text-body-md text-on-surface-variant text-pretty">
                        Guests can enjoy specialty coffee, tea, matcha, boba, smoothies, and chilled
                        refreshments at hours when traditional cafés are dark.
                      </p>
                      <p class="font-body text-body-sm text-on-surface text-pretty">
                        Actual overnight menu availability adapts automatically to fresh ingredient
                        timers, equipment condition, inventory, and sanitation status—never
                        promising products that cannot be safely maintained through the night.
                      </p>
                    </div>
                  </div>
                </div>
              }

              @case ('command-center') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
                  <div class="lg:col-span-6 flex flex-col gap-gutter-md">
                    <span class="font-label text-label-sm text-copper">Section 13 · Centralized Operations Center</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      One Fleet Dashboard for Every Location.
                    </h3>
                    <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                      Manage an entire city or national network from one centralized team without
                      stationing full-time employees at every kiosk.
                    </p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-gutter-sm border-t border-outline-variant">
                      @for (metric of commandCenterMetrics; track metric) {
                        <div class="flex items-center gap-2 font-body text-body-sm text-on-surface">
                          <mat-icon class="text-body-md text-secondary" aria-hidden="true">monitoring</mat-icon>
                          <span>{{ metric }}</span>
                        </div>
                      }
                    </div>
                  </div>
                  <div class="lg:col-span-6 rounded-xl bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
                    <span class="font-label text-label-sm text-copper">Proactive Automated Intervention Alerts</span>
                    <ul class="flex flex-col gap-2.5 font-body text-body-sm text-on-surface">
                      @for (alert of automatedAlerts; track alert) {
                        <li class="flex items-start gap-2">
                          <mat-icon class="text-body-md text-copper mt-0.5" aria-hidden="true">notification_important</mat-icon>
                          <span>{{ alert }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                </div>
              }

              @case ('safety-service') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
                  <div class="lg:col-span-6 flex flex-col gap-gutter-md">
                    <span class="font-label text-label-sm text-copper">Sections 14 &amp; 15 · Sanitation &amp; Food Safety</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      Food Safety Built Into Hardware &amp; Software.
                    </h3>
                    <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                      A dedicated field team services kiosks using data-driven replenishment and
                      cleaning schedules. If required sanitation or temperature thresholds are not
                      satisfied, affected stations automatically lock out—protecting milk, fruit,
                      tapioca, kombucha, and smoothie integrity.
                    </p>
                    <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                      Automated sensors verify consistency, while mandatory human inspections and
                      verifiable cleaning completion records uphold full food-safety compliance.
                    </p>
                  </div>
                  <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    @for (control of foodSafetyPillars; track control) {
                      <div class="flex items-start gap-2 font-body text-body-sm text-on-surface">
                        <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">health_and_safety</mat-icon>
                        <span>{{ control }}</span>
                      </div>
                    }
                  </div>
                </div>
              }

              @case ('failure-modes') {
                <div class="flex flex-col gap-gutter-lg">
                  <div class="flex flex-col gap-1 max-w-2xl">
                    <span class="font-label text-label-sm text-copper">Section 16 · Fail-Safe Engineering</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      Designed to Fail Safely Under Every Edge Case.
                    </h3>
                    <p class="font-body text-body-sm text-on-surface-variant">
                      Every kiosk includes a verified safe shutdown sequence and automated emergency
                      escalation process.
                    </p>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                    @for (item of failurePlaybooks; track item.scenario) {
                      <div class="rounded-xl bg-surface-container-low p-gutter-md flex flex-col gap-2">
                        <div class="flex items-center gap-2 text-primary">
                          <mat-icon class="text-title-md" aria-hidden="true">{{ item.icon }}</mat-icon>
                          <h4 class="font-headline text-title-sm text-on-surface">{{ item.scenario }}</h4>
                        </div>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ item.response }}</p>
                      </div>
                    }
                  </div>
                </div>
              }
            }
          </div>
        </div>
      </section>

      <!-- 7. Physical Café Design (7 Zones) & 5-Layer Shared Architecture (Sections 17 & 18) -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Section 17: Physical Design & 7 Functional Zones -->
          <div class="lg:col-span-5 flex flex-col gap-gutter-md">
            <span class="font-label text-label-md text-secondary">Section 17 · Architectural Craft</span>
            <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Seven Purpose-Built Spatial Zones.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Compact, immediately recognizable, and crafted in deep botanical green, warm ivory,
              brushed copper, natural wood, and coral botanical details—delivering a premium café
              presence without an expensive traditional interior.
            </p>

            <!-- Brand Material Swatches -->
            <div class="flex flex-wrap items-center gap-gutter-md py-gutter-sm border-y border-outline-variant font-label text-label-sm text-on-surface">
              <span class="inline-flex items-center gap-1.5">
                <span class="w-3.5 h-3.5 rounded-sm bg-primary border border-outline-variant" aria-hidden="true"></span>
                <span>Botanical Green</span>
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="w-3.5 h-3.5 rounded-sm bg-surface border border-outline-variant" aria-hidden="true"></span>
                <span>Warm Ivory</span>
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="w-3.5 h-3.5 rounded-sm bg-copper border border-outline-variant" aria-hidden="true"></span>
                <span>Copper &amp; Wood</span>
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="w-3.5 h-3.5 rounded-sm bg-rose border border-outline-variant" aria-hidden="true"></span>
                <span>Floral Coral</span>
              </span>
            </div>

            <ol class="flex flex-col gap-2.5">
              @for (zone of physicalZones; track zone.number) {
                <li class="flex items-start gap-gutter-sm py-1.5 border-b border-outline-variant/60">
                  <span class="font-label text-label-md text-copper tabular-nums shrink-0">{{ zone.number }}</span>
                  <div class="flex flex-col">
                    <span class="font-headline text-title-sm text-on-surface">{{ zone.name }}</span>
                    <span class="font-body text-body-sm text-on-surface-variant">{{ zone.purpose }}</span>
                  </div>
                </li>
              }
            </ol>
          </div>

          <!-- Section 18: 5-Layer Shared Technology Architecture -->
          <div class="lg:col-span-7 flex flex-col gap-gutter-md">
            <span class="font-label text-label-md text-secondary">Section 18 · One Shared Technology Platform</span>
            <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Five-Layer Autonomous Architecture.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              The cloud manages menus, pricing, accounts, and analytics across the network, while
              each kiosk retains local intelligence to safely finish accepted orders even during
              temporary connectivity drops.
            </p>

            <div class="flex flex-col gap-gutter-sm">
              @for (layer of architectureLayers; track layer.index) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-2">
                  <div class="flex flex-wrap items-baseline justify-between gap-2">
                    <div class="flex items-baseline gap-2">
                      <span class="font-label text-label-sm text-copper">{{ layer.index }}</span>
                      <h3 class="font-headline text-title-md text-on-surface">{{ layer.name }}</h3>
                    </div>
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant">{{ layer.role }}</p>
                  <p class="font-label text-label-sm text-primary pt-1">
                    {{ layer.components.join(' · ') }}
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Business Advantages, 5-Phase Expansion & Standardized Economics Model (Sections 19, 20, 21) -->
      <section id="rollout-economics" class="bg-surface-container-low border-t border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-section-sm">
          <!-- 8 Business Advantages -->
          <div class="flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">Section 19 · Strategic Positioning</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Why the Autonomous Model Scales.
              </h2>
              <p class="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                Designed to unlock high-traffic locations around the clock—with every advantage
                validated through real-world pilot operating costs, throughput, and maintenance data.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              @for (adv of businessAdvantages; track adv.index) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                  <span class="font-headline text-title-sm text-copper tabular-nums">{{ adv.index }}.</span>
                  <h3 class="font-headline text-title-md text-on-surface">{{ adv.title }}</h3>
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ adv.detail }}</p>
                </div>
              }
            </div>
          </div>

          <!-- 5-Phase Rollout Roadmap -->
          <div class="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-outline-variant">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">Section 20 · Disciplined Staged Expansion</span>
              <h2 class="font-display text-headline-lg-mobile md:text-display-md text-primary text-balance">
                Five-Phase Launch &amp; Growth Strategy.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Rather than automating every drink on day one, ZoeBrew deploys in five capital-disciplined
                phases to validate guest delight, equipment reliability, and unit economics first.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
              @for (step of expansionPhases; track step.phase) {
                <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-copper">{{ step.phase }}</span>
                  <h3 class="font-headline text-title-md text-on-surface">{{ step.title }}</h3>
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ step.focus }}</p>
                  <ul class="flex flex-col gap-1.5 pt-gutter-xs border-t border-outline-variant font-body text-body-sm text-on-surface">
                    @for (deliv of step.deliverables; track deliv) {
                      <li class="flex items-start gap-1.5">
                        <span aria-hidden="true" class="text-copper">·</span>
                        <span>{{ deliv }}</span>
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          </div>

          <!-- Section 21: Standardized Kiosk Economics Model + Interactive Pilot Estimator -->
          <div class="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-outline-variant">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">Section 21 · Financial &amp; Operational Discipline</span>
              <h2 class="font-display text-headline-lg-mobile md:text-display-md text-primary text-balance">
                Standardized Kiosk Economics Model.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Every ZoeBrew location is evaluated against standardized cost drivers and live
                revenue metrics. Pilot operations establish real contribution margins before
                large-scale fleet deployment.
              </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              <!-- Cost Drivers & Revenue KPIs Ledger -->
              <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-copper">11 Tracked Operating Cost Drivers</span>
                  <ul class="flex flex-col gap-1.5 font-body text-body-sm text-on-surface">
                    @for (cost of costDrivers; track cost) {
                      <li class="flex items-start gap-2">
                        <mat-icon class="text-body-sm text-copper mt-0.5" aria-hidden="true">remove</mat-icon>
                        <span>{{ cost }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-secondary">9 Measured Revenue &amp; Fleet KPIs</span>
                  <ul class="flex flex-col gap-1.5 font-body text-body-sm text-on-surface">
                    @for (kpi of revenueKpis; track kpi) {
                      <li class="flex items-start gap-2">
                        <mat-icon class="text-body-sm text-primary mt-0.5" aria-hidden="true">trending_up</mat-icon>
                        <span>{{ kpi }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <!-- Interactive 24/7 Throughput Estimator -->
              <div class="lg:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm text-secondary">Illustrative Pilot Throughput Model</span>
                  <h3 class="font-headline text-title-lg text-on-surface">24/7 Demand Scenario Explorer</h3>
                  <p class="font-body text-body-sm text-on-surface-variant">
                    Compare illustrative daily volume across daytime and overnight operating profiles.
                  </p>
                </div>

                <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilot demand presets">
                  @for (preset of economicsPresets; track preset.id) {
                    <button
                      type="button"
                      (click)="applyPreset(preset.id)"
                      class="px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap transition-colors"
                      [class]="
                        activePresetId() === preset.id
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                      "
                    >
                      {{ preset.label }}
                    </button>
                  }
                </div>

                <div class="flex flex-col gap-gutter-sm pt-gutter-xs">
                  <div class="flex items-center justify-between text-body-sm">
                    <label for="peak-orders-range" class="font-label text-label-sm text-on-surface">
                      Daytime Orders / Hour (14 hrs)
                    </label>
                    <span class="font-label text-label-md text-primary tabular-nums">{{ peakOrdersPerHour() }}</span>
                  </div>
                  <input
                    id="peak-orders-range"
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    [value]="peakOrdersPerHour()"
                    (input)="onPeakOrdersChange($event)"
                    class="w-full accent-primary cursor-pointer"
                  />

                  <div class="flex items-center justify-between text-body-sm pt-1">
                    <label for="overnight-orders-range" class="font-label text-label-sm text-on-surface">
                      Overnight Orders / Hour (10 hrs)
                    </label>
                    <span class="font-label text-label-md text-primary tabular-nums">{{ overnightOrdersPerHour() }}</span>
                  </div>
                  <input
                    id="overnight-orders-range"
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    [value]="overnightOrdersPerHour()"
                    (input)="onOvernightOrdersChange($event)"
                    class="w-full accent-primary cursor-pointer"
                  />

                  <div class="flex items-center justify-between text-body-sm pt-1">
                    <label for="aov-range" class="font-label text-label-sm text-on-surface">
                      Average Order Value
                    </label>
                    <span class="font-label text-label-md text-primary tabular-nums">
                      {{ averageOrderValue() | currency: 'USD' : 'symbol' : '1.2-2' }}
                    </span>
                  </div>
                  <input
                    id="aov-range"
                    type="range"
                    min="5"
                    max="16"
                    step="0.5"
                    [value]="averageOrderValue()"
                    (input)="onAovChange($event)"
                    class="w-full accent-primary cursor-pointer"
                  />
                </div>

                <div class="grid grid-cols-3 gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-on-surface-variant">Daily Orders</span>
                    <span class="font-headline text-title-lg text-primary tabular-nums">
                      {{ pilotEconomics().dailyOrders | number }}
                    </span>
                  </div>
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-on-surface-variant">30-Day Gross</span>
                    <span class="font-headline text-title-lg text-primary tabular-nums">
                      {{ pilotEconomics().monthlyGrossRevenue | currency: 'USD' : 'symbol' : '1.0-0' }}
                    </span>
                  </div>
                  <div class="flex flex-col">
                    <span class="font-label text-label-sm text-on-surface-variant">Overnight Mix</span>
                    <span class="font-headline text-title-lg text-copper tabular-nums">
                      {{ pilotEconomics().overnightSharePercent }}%
                    </span>
                  </div>
                </div>

                <p class="font-body text-label-sm text-on-surface-variant">
                  Illustrative gross throughput only; pilot operations establish verified net
                  contribution margins per site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Long-Term Vision Closing Banner (Section 22) -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="rounded-2xl bg-primary text-on-primary p-gutter-xl md:p-section-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div class="flex flex-col gap-gutter-sm max-w-2xl">
            <span class="font-label text-label-md text-on-primary-container">
              ZoeBrew · Brewing Life. · Beautifully Crafted. Naturally Inspired.
            </span>
            <h2 class="font-display text-headline-lg-mobile md:text-display-md text-on-primary text-balance">
              A New Generation of Cafés. Available 24/7.
            </h2>
            <p class="font-body text-body-md text-on-primary-container text-pretty">
              Whether a guest orders on their phone, walks up to a kiosk, pulls through a
              drive-through lane, or visits a flagship Beverage House—their preferences, rewards,
              and favorite drinks stay seamlessly connected across the ZoeBrew network.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-gutter-md shrink-0">
            <a
              routerLink="/contact"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-primary hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Inquire About Partnerships</span>
              <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
            </a>
            <a
              routerLink="/menu"
              class="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full border border-on-primary-container/40 text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Explore Our Drinks</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class AutonomousCafe {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Visit Us', path: '/visit-us'},
    {label: 'Autonomous 24/7 Café'},
  ];
  readonly heroImage = AUTONOMOUS_HERO_IMAGE;
  readonly automationInteriorImage = KIOSK_IMAGES.automationInterior;

  readonly executivePillars = AUTONOMOUS_EXECUTIVE_PILLARS;
  readonly cafeFormats = CAFE_FORMATS;
  readonly menuCategories = AUTONOMOUS_MENU_CATEGORIES;
  readonly productionStations = PRODUCTION_STATIONS;
  readonly orderTickets = ORDER_ZB1042_TICKETS;
  readonly schedulingSignals = SCHEDULING_SIGNALS;
  readonly paymentMethods = PAYMENT_METHODS_LIST;
  readonly appCapabilities = MOBILE_APP_CAPABILITIES;
  readonly continuousMonitors = CONTINUOUS_MONITORS;
  readonly commandCenterMetrics = COMMAND_CENTER_METRICS;
  readonly automatedAlerts = AUTOMATED_ALERTS;
  readonly foodSafetyPillars = FOOD_SAFETY_PILLARS;
  readonly failurePlaybooks = FAILURE_PLAYBOOKS;
  readonly physicalZones = PHYSICAL_ZONES;
  readonly architectureLayers = ARCHITECTURE_LAYERS;
  readonly businessAdvantages = BUSINESS_ADVANTAGES;
  readonly expansionPhases = EXPANSION_PHASES;
  readonly costDrivers = ECONOMICS_COST_DRIVERS;
  readonly revenueKpis = ECONOMICS_REVENUE_KPIS;

  readonly operationsTabs: readonly {id: OperationsDomainId; label: string}[] = [
    {id: 'overnight', label: '24/7 & Overnight'},
    {id: 'command-center', label: 'Operations Center'},
    {id: 'safety-service', label: 'Food Safety & Cleaning'},
    {id: 'failure-modes', label: 'Fail-Safe Design'},
  ];

  readonly economicsPresets: readonly {
    id: 'campus' | 'airport' | 'flagship';
    label: string;
    peak: number;
    overnight: number;
    aov: number;
  }[] = [
    {id: 'campus', label: 'Campus / Retail', peak: 14, overnight: 3, aov: 8.0},
    {id: 'airport', label: 'Airport / Transit', peak: 22, overnight: 6, aov: 9.5},
    {id: 'flagship', label: 'Beverage House', peak: 30, overnight: 8, aov: 10.5},
  ];

  readonly selectedFormatId = signal<CafeFormatId>('beverage-house');
  readonly selectedMenuCategoryId = signal<AutonomousMenuCategoryId>('coffee');
  readonly selectedStationId = signal<StationModuleId>('coffee');
  readonly selectedOpsDomain = signal<OperationsDomainId>('overnight');

  readonly activePresetId = signal<'campus' | 'airport' | 'flagship' | 'custom'>('airport');
  readonly peakOrdersPerHour = signal(22);
  readonly overnightOrdersPerHour = signal(6);
  readonly averageOrderValue = signal(9.5);

  readonly activeFormat = computed(() => getCafeFormat(this.selectedFormatId()));
  readonly activeMenuCategory = computed(() => getAutonomousMenuCategory(this.selectedMenuCategoryId()));
  readonly activeStation = computed(() => getProductionStation(this.selectedStationId()));

  readonly pilotEconomics = computed(() =>
    calculatePilotEconomics({
      peakOrdersPerHour: this.peakOrdersPerHour(),
      overnightOrdersPerHour: this.overnightOrdersPerHour(),
      averageOrderValue: this.averageOrderValue(),
      peakHoursPerDay: 14,
    }),
  );

  selectFormat(id: CafeFormatId): void {
    this.selectedFormatId.set(id);
  }

  selectMenuCategory(id: AutonomousMenuCategoryId): void {
    this.selectedMenuCategoryId.set(id);
  }

  selectStation(id: StationModuleId): void {
    this.selectedStationId.set(id);
  }

  selectOpsDomain(id: OperationsDomainId): void {
    this.selectedOpsDomain.set(id);
  }

  applyPreset(id: 'campus' | 'airport' | 'flagship'): void {
    const preset = this.economicsPresets.find((p) => p.id === id);
    if (!preset) {
      return;
    }
    this.activePresetId.set(id);
    this.peakOrdersPerHour.set(preset.peak);
    this.overnightOrdersPerHour.set(preset.overnight);
    this.averageOrderValue.set(preset.aov);
  }

  onPeakOrdersChange(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.activePresetId.set('custom');
    this.peakOrdersPerHour.set(value);
  }

  onOvernightOrdersChange(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.activePresetId.set('custom');
    this.overnightOrdersPerHour.set(value);
  }

  onAovChange(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.activePresetId.set('custom');
    this.averageOrderValue.set(value);
  }
}
