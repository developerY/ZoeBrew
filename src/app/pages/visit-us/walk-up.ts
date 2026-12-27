import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {CurrencyPipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {VisitSubnav} from '../../shared/visit-subnav';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {BreadcrumbItem} from '../../data/navigation-data';
import {KIOSK_IMAGES} from '../../data/kiosk-data';
import {
  ArchitectureTabId,
  CUSTOMIZER_DRINKS,
  DASHBOARD_DOMAINS,
  EXCEPTION_PLAYBOOKS,
  FOOD_SAFETY_CONTROLS,
  HARDWARE_COMPONENTS,
  MOBILE_APP_PERKS,
  MOBILE_APP_WALKUP_STEPS,
  OMS_CAPABILITIES,
  OMS_ORDER_EXAMPLE,
  OMS_TICKET_STATES,
  PAYMENT_METHODS,
  PICKUP_MODES,
  PRODUCTION_MODULES,
  PickupModeId,
  ProductionModuleId,
  QUALITY_CHECKS,
  ROLLOUT_PHASES,
  SIZE_UPCHARGES,
  SOFTWARE_LAYERS,
  WALKUP_CAPABILITIES,
  WALKUP_HERO_IMAGE,
  WALKUP_JOURNEY_STAGES,
  WALKUP_MENU_CATEGORIES,
  WalkupCartItem,
  WalkupStepId,
  addOrBatchCartItem,
  calculateCustomDrinkPrice,
  getPickupMode,
  getProductionModule,
} from '../../data/walkup-data';

@Component({
  selector: 'app-walk-up',
  imports: [RouterLink, CurrencyPipe, MatIconModule, EditorialImage, VisitSubnav, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- 1. Hero & Overview -->
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm">
        <div class="mb-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
        </div>
        <div class="mb-gutter-lg">
          <app-visit-subnav />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-md">
            <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-md text-secondary">
              <span>Visit Us</span>
              <span aria-hidden="true" class="text-outline">·</span>
              <span>Automated Walk-Up Kiosk System</span>
            </div>

            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Walk Up. Order. Watch It Craft.
            </h1>

            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              A miniature automated beverage factory wrapped in a warm ZoeBrew café experience.
              Guests walk up, customize espresso, matcha, boba, smoothies, or zero-proof mocktails,
              pay seamlessly, and collect everything without a cashier or conventional counter.
            </p>

            <div class="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#walkup-flow"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <mat-icon class="text-title-md" aria-hidden="true">touch_app</mat-icon>
                <span class="font-label text-label-lg">Try Interactive Walk-Up Flow</span>
              </a>
              <a
                routerLink="/contact"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <span class="font-label text-label-lg">Partner With ZoeBrew</span>
              </a>
            </div>

            <!-- 6-Stage Journey Strip -->
            <div class="pt-gutter-md mt-gutter-xs border-t border-outline-variant flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm text-on-surface">
              @for (stage of journeyStages; track stage; let last = $last) {
                <span>{{ stage }}</span>
                @if (!last) {
                  <span aria-hidden="true" class="text-copper">→</span>
                }
              }
            </div>
          </div>

          <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div class="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[3/2]">
              <app-editorial-image
                [src]="heroImage"
                alt="ZoeBrew Automated Walk-Up Kiosk featuring fluted wood paneling, deep botanical green signage, Order Here touchscreen, automated beverage machines, and Pick Up Here bay"
                loading="eager"
              />
            </div>
            <div class="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant px-1">
              <span>No Cashier · No Conventional Ordering Counter</span>
              <span class="text-copper">Touchscreen &amp; ZoeBrew Mobile App</span>
            </div>
          </div>
        </div>

        <!-- 5 Core Capabilities -->
        <div class="mt-section-sm pt-gutter-xl border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg">
          @for (cap of capabilities; track cap.index) {
            <div class="flex flex-col gap-1.5">
              <span class="font-headline text-title-md text-copper tabular-nums">{{ cap.index }}.</span>
              <h2 class="font-headline text-title-md text-on-surface">{{ cap.title }}</h2>
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ cap.summary }}</p>
            </div>
          }
        </div>
      </section>

      <!-- 2. Interactive 5-Step Walk-Up Customer Experience -->
      <section id="walkup-flow" class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">The Walk-Up Customer Experience</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Five Steps From Welcome Screen to Pickup.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Both the walk-up touchscreen and the ZoeBrew mobile app feed into the exact same
                ordering and production engine. Explore every step—including live drink customization
                and automatic cart batching below.
              </p>
            </div>

            <!-- Interactive Step Switcher -->
            <div
              class="inline-flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 rounded-2xl lg:rounded-full bg-surface-container-lowest border border-outline-variant self-start lg:self-auto shrink-0"
              role="tablist"
              aria-label="Walk-up customer experience steps"
            >
              @for (step of stepTabs; track step.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="activeStep() === step.id"
                  (click)="selectStep(step.id)"
                  class="px-3 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                  [class]="
                    activeStep() === step.id
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  "
                >
                  {{ step.label }}
                </button>
              }
            </div>
          </div>

          <!-- Step Content Panel -->
          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl">
            @switch (activeStep()) {
              @case ('welcome') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                  <div class="lg:col-span-6 rounded-xl bg-primary text-on-primary p-gutter-xl flex flex-col gap-gutter-lg">
                    <div class="flex flex-col gap-1">
                      <span class="font-label text-label-sm text-on-primary-container uppercase tracking-widest">
                        ZoeBrew · Brewing Life.
                      </span>
                      <h3 class="font-display text-headline-lg text-on-primary">
                        Welcome! What would you like today?
                      </h3>
                    </div>

                    <div class="flex flex-col gap-gutter-sm">
                      <button
                        type="button"
                        (click)="selectStep('menu')"
                        class="w-full flex items-center justify-between px-gutter-lg py-3.5 rounded-xl bg-surface text-primary hover:bg-surface-container-low font-label text-label-lg transition-colors"
                      >
                        <span>Start Your Order</span>
                        <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                      </button>
                      <a
                        href="#pickup-system"
                        class="w-full flex items-center justify-between px-gutter-lg py-3.5 rounded-xl border border-on-primary-container/35 text-on-primary hover:bg-primary-container font-label text-label-lg transition-colors"
                      >
                        <span>Pick Up an Existing Order</span>
                        <mat-icon class="text-title-md" aria-hidden="true">qr_code_scanner</mat-icon>
                      </a>
                      <button
                        type="button"
                        (click)="selectStep('payment')"
                        class="w-full flex items-center justify-between px-gutter-lg py-3.5 rounded-xl border border-on-primary-container/35 text-on-primary hover:bg-primary-container font-label text-label-lg transition-colors"
                      >
                        <span>Scan ZoeBrew App</span>
                        <mat-icon class="text-title-md" aria-hidden="true">smartphone</mat-icon>
                      </button>
                    </div>
                  </div>

                  <div class="lg:col-span-6 flex flex-col gap-gutter-md">
                    <span class="font-label text-label-sm text-copper uppercase">Step 1 · Welcome Screen</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      Botanical Luxury Meets Instant Clarity.
                    </h3>
                    <p class="font-body text-body-md text-on-surface-variant text-pretty">
                      Wrapped in deep botanical green, warm ivory, brushed copper, and vivid beverage
                      photography, the idle touchscreen showcases seasonal creations and three large,
                      zero-confusion starting actions.
                    </p>
                    <ul class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface-variant">
                      <li class="flex items-start gap-2">
                        <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">check</mat-icon>
                        <span>Displays featured drinks, limited creations, and seasonal specials</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">check</mat-icon>
                        <span>Automatically returns to the Welcome Screen after idle inactivity</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <mat-icon class="text-body-md text-primary mt-0.5" aria-hidden="true">check</mat-icon>
                        <span>Identical account &amp; loyalty recognition when guests scan the ZoeBrew App</span>
                      </li>
                    </ul>
                  </div>
                </div>
              }

              @case ('menu') {
                <div class="flex flex-col gap-gutter-lg">
                  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                    <div class="flex flex-col gap-1">
                      <span class="font-label text-label-sm text-copper uppercase">Step 2 · Browse the Menu</span>
                      <h3 class="font-headline text-headline-md text-on-surface">
                        Ten Organized Digital Categories.
                      </h3>
                      <p class="font-body text-body-sm md:text-body-md text-on-surface-variant">
                        Guests browse vibrant photography, descriptions, and live pricing freely without committing to an order.
                      </p>
                    </div>
                    <button
                      type="button"
                      (click)="selectStep('customize')"
                      class="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-md whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>Customize a Drink</span>
                      <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                    </button>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
                    @for (cat of menuCategories; track cat.name) {
                      <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                        <span class="font-headline text-title-md text-primary">{{ cat.name }}</span>
                        <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ cat.examples }}</p>
                      </div>
                    }
                  </div>
                </div>
              }

              @case ('customize') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div class="lg:col-span-7 flex flex-col gap-gutter-md">
                    <div class="flex flex-col gap-1">
                      <span class="font-label text-label-sm text-copper uppercase">Step 3 · Interactive Drink Customizer</span>
                      <h3 class="font-headline text-headline-md text-on-surface">
                        Equipment-Validated Customization.
                      </h3>
                      <p class="font-body text-body-sm text-on-surface-variant">
                        The touchscreen only presents options that the selected beverage and active production station can actually execute.
                      </p>
                    </div>

                    <!-- Select Beverage Preset -->
                    <div class="flex flex-col gap-2">
                      <span class="font-label text-label-sm text-on-surface">Select Sample Beverage</span>
                      <div class="flex flex-wrap gap-2">
                        @for (drink of customizerDrinks; track drink.id) {
                          <button
                            type="button"
                            (click)="selectDrinkPreset(drink.id)"
                            class="px-3.5 py-2 rounded-full font-label text-label-sm border transition-colors whitespace-nowrap"
                            [class]="
                              selectedDrinkId() === drink.id
                                ? 'bg-primary text-on-primary border-primary'
                                : 'bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface'
                            "
                          >
                            {{ drink.name }}
                          </button>
                        }
                      </div>
                    </div>

                    <!-- Size -->
                    <div class="flex flex-col gap-2">
                      <span class="font-label text-label-sm text-on-surface">Choose Size</span>
                      <div class="flex flex-wrap gap-2">
                        @for (sz of sizes; track sz) {
                          <button
                            type="button"
                            (click)="selectSize(sz)"
                            class="px-3.5 py-1.5 rounded-lg font-label text-label-sm border transition-colors"
                            [class]="
                              selectedSize() === sz
                                ? 'bg-primary text-on-primary border-primary'
                                : 'bg-surface-container-low border-outline-variant text-on-surface'
                            "
                          >
                            {{ sz }}
                            @if (sizeUpcharges[sz] > 0) {
                              <span class="tabular-nums"> (+{{ sizeUpcharges[sz] | currency }})</span>
                            }
                          </button>
                        }
                      </div>
                    </div>

                    <!-- Milk / Base -->
                    <div class="flex flex-col gap-2">
                      <span class="font-label text-label-sm text-on-surface">Choose Milk / Base</span>
                      <div class="flex flex-wrap gap-2">
                        @for (milk of activeDrink().milks; track milk) {
                          <button
                            type="button"
                            (click)="selectMilk(milk)"
                            class="px-3.5 py-1.5 rounded-lg font-label text-label-sm border transition-colors"
                            [class]="
                              selectedMilk() === milk
                                ? 'bg-primary text-on-primary border-primary'
                                : 'bg-surface-container-low border-outline-variant text-on-surface'
                            "
                          >
                            {{ milk }}
                          </button>
                        }
                      </div>
                    </div>

                    <!-- Sweetness -->
                    <div class="flex flex-col gap-2">
                      <span class="font-label text-label-sm text-on-surface">Choose Sweetness</span>
                      <div class="flex flex-wrap gap-2">
                        @for (level of sweetnessLevels; track level) {
                          <button
                            type="button"
                            (click)="selectSweetness(level)"
                            class="px-3.5 py-1.5 rounded-lg font-label text-label-sm border transition-colors"
                            [class]="
                              selectedSweetness() === level
                                ? 'bg-primary text-on-primary border-primary'
                                : 'bg-surface-container-low border-outline-variant text-on-surface'
                            "
                          >
                            {{ level }}
                          </button>
                        }
                      </div>
                    </div>

                    <!-- Modifiers -->
                    <div class="flex flex-col gap-2">
                      <span class="font-label text-label-sm text-on-surface">Modifiers &amp; Toppings</span>
                      <div class="flex flex-wrap gap-2">
                        @for (mod of activeDrink().modifiers; track mod.label) {
                          <button
                            type="button"
                            (click)="toggleModifier(mod.label)"
                            class="px-3.5 py-1.5 rounded-lg font-label text-label-sm border transition-colors"
                            [class]="
                              isModifierSelected(mod.label)
                                ? 'bg-secondary text-on-secondary border-secondary'
                                : 'bg-surface-container-low border-outline-variant text-on-surface'
                            "
                          >
                            {{ mod.label }}
                            @if (mod.price > 0) {
                              <span class="tabular-nums"> (+{{ mod.price | currency }})</span>
                            }
                          </button>
                        }
                      </div>
                    </div>
                  </div>

                  <!-- Live Order Summary -->
                  <div class="lg:col-span-5 rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                    <div class="flex items-start justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                      <div>
                        <span class="font-label text-label-sm text-secondary">{{ activeDrink().station }}</span>
                        <h4 class="font-headline text-title-lg text-on-surface">{{ activeDrink().name }}</h4>
                      </div>
                      <span class="font-headline text-headline-sm text-primary tabular-nums">
                        {{ liveCustomPrice() | currency }}
                      </span>
                    </div>

                    <dl class="flex flex-col gap-2 text-body-sm">
                      <div class="flex justify-between gap-2">
                        <dt class="text-on-surface-variant">Size</dt>
                        <dd class="font-medium text-on-surface">{{ selectedSize() }}</dd>
                      </div>
                      <div class="flex justify-between gap-2">
                        <dt class="text-on-surface-variant">Milk / Base</dt>
                        <dd class="font-medium text-on-surface">{{ selectedMilk() }}</dd>
                      </div>
                      <div class="flex justify-between gap-2">
                        <dt class="text-on-surface-variant">Sweetness</dt>
                        <dd class="font-medium text-on-surface">{{ selectedSweetness() }}</dd>
                      </div>
                      <div class="flex justify-between gap-2">
                        <dt class="text-on-surface-variant">Add-Ins</dt>
                        <dd class="font-medium text-on-surface text-right">
                          {{ selectedModifiers().length ? selectedModifiers().join(', ') : 'None' }}
                        </dd>
                      </div>
                    </dl>

                    <div class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant">
                      <button
                        type="button"
                        (click)="addCurrentToCart()"
                        class="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg transition-colors"
                      >
                        <mat-icon class="text-title-md" aria-hidden="true">add_shopping_cart</mat-icon>
                        <span>Add to Order ({{ liveCustomPrice() | currency }})</span>
                      </button>

                      <button
                        type="button"
                        (click)="selectStep('cart')"
                        class="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface font-label text-label-md transition-colors"
                      >
                        <span>View Smart Cart ({{ totalCartCount() }} items)</span>
                      </button>
                    </div>
                  </div>
                </div>
              }

              @case ('cart') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div class="lg:col-span-7 flex flex-col gap-gutter-md">
                    <div class="flex flex-col gap-1">
                      <span class="font-label text-label-sm text-copper uppercase">Step 4 · Shopping Cart &amp; Intelligent Batching</span>
                      <h3 class="font-headline text-headline-md text-on-surface">
                        Identical Drinks Group Automatically.
                      </h3>
                      <p class="font-body text-body-sm text-on-surface-variant">
                        Multi-item orders let guests edit or remove drinks prior to payment while identical builds
                        batch together into synchronized production runs.
                      </p>
                    </div>

                    <div class="divide-y divide-outline-variant border-y border-outline-variant">
                      @for (item of cartItems(); track item.key) {
                        <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                          <div class="flex flex-col gap-0.5 min-w-0">
                            <div class="flex items-center gap-2 flex-wrap">
                              <span class="font-headline text-title-md text-on-surface">
                                {{ item.size }} {{ item.name }}
                              </span>
                              @if (item.quantity > 1) {
                                <span class="font-label text-label-sm text-secondary">
                                  · Batched ×{{ item.quantity }} for synchronized prep
                                </span>
                              }
                            </div>
                            <span class="font-body text-body-sm text-on-surface-variant">{{ item.details }}</span>
                          </div>

                          <div class="flex items-center gap-gutter-md shrink-0">
                            <div class="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low">
                              <button
                                type="button"
                                (click)="decrementCartItem(item.key)"
                                [attr.aria-label]="'Decrease quantity of ' + item.name"
                                class="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-primary"
                              >
                                <mat-icon class="text-body-md" aria-hidden="true">remove</mat-icon>
                              </button>
                              <span class="px-2 font-label text-label-md tabular-nums">{{ item.quantity }}</span>
                              <button
                                type="button"
                                (click)="incrementCartItem(item.key)"
                                [attr.aria-label]="'Increase quantity of ' + item.name"
                                class="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-primary"
                              >
                                <mat-icon class="text-body-md" aria-hidden="true">add</mat-icon>
                              </button>
                            </div>

                            <span class="font-label text-label-lg text-on-surface tabular-nums min-w-16 text-right">
                              {{ item.unitPrice * item.quantity | currency }}
                            </span>
                          </div>
                        </div>
                      } @empty {
                        <div class="py-6 text-center font-body text-body-md text-on-surface-variant">
                          Your sample cart is empty. Add a custom drink in Step 3 to preview intelligent batching.
                        </div>
                      }
                    </div>
                  </div>

                  <div class="lg:col-span-5 rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                    <h4 class="font-headline text-title-lg text-on-surface">Transaction Summary</h4>
                    <dl class="flex flex-col gap-2 text-body-sm pb-gutter-sm border-b border-outline-variant">
                      <div class="flex justify-between">
                        <dt class="text-on-surface-variant">Subtotal ({{ totalCartCount() }} items)</dt>
                        <dd class="tabular-nums text-on-surface">{{ cartSubtotal() | currency }}</dd>
                      </div>
                      <div class="flex justify-between">
                        <dt class="text-on-surface-variant">Estimated Tax (8.5%)</dt>
                        <dd class="tabular-nums text-on-surface">{{ cartTax() | currency }}</dd>
                      </div>
                      <div class="flex justify-between pt-2 border-t border-outline-variant font-semibold text-body-md">
                        <dt class="text-on-surface">Total</dt>
                        <dd class="tabular-nums text-primary">{{ cartTotal() | currency }}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      (click)="selectStep('payment')"
                      class="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg transition-colors"
                    >
                      <span>Continue to Payment</span>
                      <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                    </button>
                  </div>
                </div>
              }

              @case ('payment') {
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                  <div class="lg:col-span-6 flex flex-col gap-gutter-md">
                    <span class="font-label text-label-sm text-copper uppercase">Step 5 · Payment &amp; Queue Confirmation</span>
                    <h3 class="font-headline text-headline-md text-on-surface">
                      Authorized Checkout. Instant Order Routing.
                    </h3>
                    <p class="font-body text-body-md text-on-surface-variant text-pretty">
                      Every transaction requires verified payment authorization before a single beverage
                      ticket is released to production stations.
                    </p>
                    <div class="grid grid-cols-2 gap-2 pt-gutter-sm border-t border-outline-variant">
                      @for (method of paymentMethods; track method) {
                        <div class="flex items-center gap-2 font-body text-body-sm text-on-surface">
                          <mat-icon class="text-body-md text-primary" aria-hidden="true">verified</mat-icon>
                          <span>{{ method }}</span>
                        </div>
                      }
                    </div>
                  </div>

                  <div class="lg:col-span-6 rounded-xl bg-primary text-on-primary p-gutter-xl flex flex-col gap-gutter-md">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-label text-label-sm text-on-primary-container uppercase tracking-widest">
                        Payment Authorized
                      </span>
                      <span class="font-label text-label-sm text-on-primary-container tabular-nums">
                        {{ omsExample.eta }}
                      </span>
                    </div>
                    <div class="font-display text-display-md text-on-primary tabular-nums">
                      {{ omsExample.orderNumber }}
                    </div>
                    <p class="font-headline text-title-lg text-on-primary-container">
                      "Your ZoeBrew experience is being prepared!"
                    </p>
                    <p class="font-body text-body-sm text-on-primary-container/90">
                      Estimated preparation time is calculated dynamically from the real-time production queue across active stations.
                    </p>
                  </div>
                </div>
              }
            }
          </div>
        </div>
      </section>

      <!-- 3. Automated Production System (5 Specialized Modules A–E) -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
            <span class="font-label text-label-md text-copper">Automated Production System</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Five Specialized Beverage Stations Working in Concert.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Rather than forcing one giant machine to make every drink, ZoeBrew coordinates five
              modular, independently serviceable beverage production stations through one central computer brain.
            </p>
          </div>

          <div class="lg:col-span-6 rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[16/9]">
            <app-editorial-image
              [src]="kioskImages.automationInterior"
              alt="Interior view of ZoeBrew modular automated beverage production stations including espresso extraction, matcha whisking, and refrigerated botanical dispensing"
            />
          </div>
        </div>

        <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div
            class="flex flex-wrap items-center gap-gutter-xs pb-gutter-md border-b border-outline-variant"
            role="tablist"
            aria-label="Automated beverage production modules"
          >
            @for (mod of productionModules; track mod.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeModuleId() === mod.id"
                (click)="selectModule(mod.id)"
                class="px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                [class]="
                  activeModuleId() === mod.id
                    ? 'bg-primary text-on-primary border border-primary'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface'
                "
              >
                {{ mod.code }} · {{ mod.shortLabel }}
              </button>
            }
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div class="lg:col-span-5 flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-1">
                <span class="font-label text-label-sm text-secondary uppercase">{{ activeModule().code }}</span>
                <h3 class="font-headline text-headline-md text-primary">{{ activeModule().name }}</h3>
              </div>

              <div class="flex flex-col gap-2">
                <span class="font-label text-label-sm text-on-surface">Beverages Crafted</span>
                <div class="flex flex-wrap gap-x-2 gap-y-1 font-body text-body-sm text-on-surface-variant">
                  @for (item of activeModule().handles; track item; let last = $last) {
                    <span>{{ item }}</span>
                    @if (!last) {
                      <span aria-hidden="true" class="text-outline">·</span>
                    }
                  }
                </div>
              </div>

              <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md">
                <span class="font-label text-label-sm text-copper block mb-1">Operational Craft &amp; Safety</span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ activeModule().operationalNote }}
                </p>
              </div>
            </div>

            <div class="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span class="font-label text-label-sm text-on-surface">Automated Preparation Sequence</span>
              <ol class="divide-y divide-outline-variant/60 border-t border-outline-variant/60">
                @for (step of activeModule().steps; track step; let i = $index) {
                  <li class="py-2.5 flex items-baseline gap-gutter-md">
                    <span class="font-label text-label-sm text-copper tabular-nums shrink-0">
                      0{{ i + 1 }}
                    </span>
                    <span class="font-body text-body-sm md:text-body-md text-on-surface">{{ step }}</span>
                  </li>
                }
              </ol>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Central Order Brain, Digital Cup ID & Automated QC -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col gap-gutter-xs max-w-3xl">
            <span class="font-label text-label-md text-secondary">Central Order Management &amp; Cup Tracking</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Every Drink Tracked by Unique QR Cup ID.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Every walk-up touchscreen, mobile app, and drive-through order enters one central software brain
              that validates inventory, splits multi-drink orders across stations, prints unique cup labels, and runs sensor QC before release.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            @for (stage of omsCapabilities; track stage.code) {
              <div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <span class="font-label text-label-sm text-copper">Stage {{ stage.code }}</span>
                <h3 class="font-headline text-title-lg text-on-surface">{{ stage.title }}</h3>
                <ul class="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
                  @for (point of stage.points; track point) {
                    <li class="flex items-start gap-1.5">
                      <span aria-hidden="true" class="text-primary">·</span>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>

          <!-- Order #B1042 Split Ticket + Quality Control -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                  <div>
                    <span class="font-label text-label-sm text-secondary">Live Parallel Ticket Example</span>
                    <h3 class="font-headline text-headline-sm text-primary tabular-nums">{{ omsExample.orderNumber }}</h3>
                  </div>
                  <span class="font-label text-label-sm text-copper">4 Independent Station Tickets</span>
                </div>

                <div class="divide-y divide-outline-variant/60">
                  @for (ticket of omsExample.items; track ticket.cupId) {
                    <div class="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <span class="sm:col-span-3 font-label text-label-sm text-primary tabular-nums">{{ ticket.cupId }}</span>
                      <span class="sm:col-span-4 font-headline text-title-sm text-on-surface">{{ ticket.item }}</span>
                      <span class="sm:col-span-3 font-body text-body-sm text-on-surface-variant">{{ ticket.station }}</span>
                      <span class="sm:col-span-2 font-label text-label-sm text-secondary sm:text-right">{{ ticket.status }}</span>
                    </div>
                  }
                </div>

                <div class="pt-gutter-sm border-t border-outline-variant flex flex-col gap-2">
                  <span class="font-label text-label-sm text-on-surface">QR Cup Label Contents</span>
                  <div class="flex flex-wrap gap-x-3 gap-y-1 font-body text-body-sm text-on-surface-variant">
                    @for (field of omsExample.labelFields; track field; let last = $last) {
                      <span>{{ field }}</span>
                      @if (!last) {
                        <span aria-hidden="true" class="text-outline">·</span>
                      }
                    }
                  </div>
                </div>
              </div>

              <div class="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm text-on-surface-variant">
                <span class="text-on-surface">Task States:</span>
                @for (state of ticketStates; track state; let last = $last) {
                  <span>{{ state }}</span>
                  @if (!last) {
                    <span aria-hidden="true" class="text-outline">·</span>
                  }
                }
              </div>
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-copper">Automated Quality Control</span>
                  <h3 class="font-headline text-headline-sm text-primary">
                    Seven Sensor &amp; Vision Verification Checks.
                  </h3>
                </div>

                <ul class="flex flex-col gap-2.5">
                  @for (check of qualityChecks; track check) {
                    <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">check_circle</mat-icon>
                      <span>{{ check }}</span>
                    </li>
                  }
                </ul>
              </div>

              <p class="pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface-variant text-pretty">
                Transparency note: Automated sensors verify mechanical preparation conditions—they do not replace
                strict allergen protocols, cold-chain freshness management, or ingredient quality controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Smart Pickup System & Unified Mobile App -->
      <section id="pickup-system" class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <!-- Left: Pickup Mode Explorer -->
          <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-md text-copper">The Pickup System</span>
                  <h2 class="font-headline text-headline-md text-primary">Zero-Friction Collection.</h2>
                </div>

                <div
                  class="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant self-start sm:self-auto"
                  role="tablist"
                  aria-label="Pickup system options"
                >
                  @for (mode of pickupModes; track mode.id) {
                    <button
                      type="button"
                      role="tab"
                      [attr.aria-selected]="activePickupId() === mode.id"
                      (click)="selectPickupMode(mode.id)"
                      class="px-3.5 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors"
                      [class]="
                        activePickupId() === mode.id
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      "
                    >
                      {{ mode.title }}
                    </button>
                  }
                </div>
              </div>

              <div class="flex flex-col gap-2 pt-gutter-sm border-t border-outline-variant">
                <span class="font-label text-label-sm text-secondary">{{ activePickup().optionLabel }}</span>
                <h3 class="font-headline text-headline-sm text-on-surface">{{ activePickup().title }}</h3>
                <p class="font-body text-body-md text-on-surface-variant text-pretty">
                  {{ activePickup().summary }}
                </p>
              </div>

              <ul class="flex flex-col gap-2.5">
                @for (item of activePickup().highlights; track item) {
                  <li class="flex items-start gap-2 font-body text-body-sm md:text-body-md text-on-surface-variant">
                    <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">check</mat-icon>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant">
              {{ activePickup().note }}
            </div>
          </div>

          <!-- Right: Shared Mobile App Integration -->
          <div class="lg:col-span-5 rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-1">
                <span class="font-label text-label-md text-secondary">Unified Mobile App</span>
                <h2 class="font-headline text-headline-md text-primary">
                  One App Across Walk-Up &amp; Drive-Through.
                </h2>
              </div>

              <ol class="flex flex-col gap-2">
                @for (step of mobileSteps; track step; let i = $index) {
                  <li class="flex items-baseline gap-gutter-sm font-body text-body-sm text-on-surface-variant">
                    <span class="font-label text-label-sm text-copper tabular-nums shrink-0">0{{ i + 1 }}</span>
                    <span>{{ step }}</span>
                  </li>
                }
              </ol>
            </div>

            <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-2">
              <span class="font-label text-label-sm text-on-surface">Built-In Member Capabilities</span>
              <div class="flex flex-wrap gap-x-2 gap-y-1 font-body text-body-sm text-on-surface-variant">
                @for (perk of mobilePerks; track perk; let last = $last) {
                  <span>{{ perk }}</span>
                  @if (!last) {
                    <span aria-hidden="true" class="text-outline">·</span>
                  }
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Platform Architecture (Software Layers, Hardware Matrix, Fleet Dashboard) -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary">System Engineering &amp; Fleet Control</span>
              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                Hardware, 5-Layer Software &amp; Central Management.
              </h2>
            </div>

            <div
              class="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container-lowest border border-outline-variant self-start lg:self-auto"
              role="tablist"
              aria-label="System architecture views"
            >
              @for (tab of architectureTabs; track tab.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="activeArchTab() === tab.id"
                  (click)="selectArchTab(tab.id)"
                  class="px-gutter-md py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors"
                  [class]="
                    activeArchTab() === tab.id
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
            @switch (activeArchTab()) {
              @case ('software') {
                <div class="flex flex-col gap-gutter-lg">
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
                    @for (layer of softwareLayers; track layer.layer) {
                      <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-2">
                        <span class="font-label text-label-sm text-copper">{{ layer.layer }}</span>
                        <h3 class="font-headline text-title-md text-primary">{{ layer.title }}</h3>
                        <ul class="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                          @for (comp of layer.components; track comp) {
                            <li>{{ comp }}</li>
                          }
                        </ul>
                      </div>
                    }
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
                    Resilience principle: The cloud platform orchestrates the network while each kiosk's local edge
                    system completes accepted orders even if internet connectivity temporarily drops.
                  </p>
                </div>
              }

              @case ('hardware') {
                <div class="flex flex-col gap-gutter-lg">
                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-gutter-lg gap-y-3">
                    @for (hw of hardwareSpecs; track hw.hardware) {
                      <div class="py-2.5 border-b border-outline-variant/60 flex flex-col gap-0.5">
                        <span class="font-headline text-title-sm text-on-surface">{{ hw.hardware }}</span>
                        <span class="font-body text-body-sm text-on-surface-variant">{{ hw.responsibility }}</span>
                      </div>
                    }
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
                    Industrial safety standard: A touchscreen device never directly drives high-power beverage machinery.
                    All motors, heaters, pumps, and valves communicate through documented interfaces via a rated industrial
                    controller with hardware safety interlocks.
                  </p>
                </div>
              }

              @case ('dashboard') {
                <div class="flex flex-col gap-gutter-lg">
                  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
                    @for (domain of dashboardDomains; track domain.title) {
                      <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-2">
                        <h3 class="font-headline text-title-md text-primary">{{ domain.title }}</h3>
                        <ul class="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
                          @for (item of domain.items; track item) {
                            <li>{{ item }}</li>
                          }
                        </ul>
                      </div>
                    }
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
                    Fail-safe operations: Critical machinery faults immediately trigger safe equipment shutdown rather than attempting to continue beverage production.
                  </p>
                </div>
              }
            }
          </div>
        </div>
      </section>

      <!-- 7. Food Safety, Exception Handling & 4-Phase Rollout -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <!-- Hygiene & Food Safety -->
          <div class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col gap-1">
              <span class="font-label text-label-md text-secondary">Hygiene, Food Safety &amp; Maintenance</span>
              <h2 class="font-headline text-headline-md text-primary">
                Built-In Sanitation &amp; Overdue-Cycle Lockouts.
              </h2>
            </div>

            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-2.5 pt-gutter-sm border-t border-outline-variant">
              @for (control of foodSafetyControls; track control) {
                <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                  <span aria-hidden="true" class="text-primary font-semibold">·</span>
                  <span>{{ control }}</span>
                </li>
              }
            </ul>
          </div>

          <!-- Exception Handling -->
          <div class="lg:col-span-6 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div class="flex flex-col gap-1">
              <span class="font-label text-label-md text-copper">Exception Handling</span>
              <h2 class="font-headline text-headline-md text-primary">
                Graceful Recovery When Anything Goes Wrong.
              </h2>
            </div>

            <dl class="divide-y divide-outline-variant/60 border-t border-outline-variant">
              @for (item of exceptionPlaybooks; track item.scenario) {
                <div class="py-2.5 flex flex-col gap-0.5">
                  <dt class="font-headline text-title-sm text-on-surface">{{ item.scenario }}</dt>
                  <dd class="font-body text-body-sm text-on-surface-variant">{{ item.response }}</dd>
                </div>
              }
            </dl>
          </div>
        </div>

        <!-- 4-Phase Development Strategy -->
        <div class="pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex flex-col gap-1 max-w-2xl">
            <span class="font-label text-label-md text-secondary">Recommended Development Strategy</span>
            <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Four Phased Milestones on One Shared Platform.
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            @for (stage of rolloutPhases; track stage.phase) {
              <article class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <span class="font-label text-label-sm text-copper tabular-nums">{{ stage.phase }}</span>
                <h3 class="font-headline text-title-lg text-primary">{{ stage.title }}</h3>
                <p class="font-body text-body-sm text-on-surface-variant">{{ stage.goal }}</p>
                <ul class="pt-gutter-sm mt-auto border-t border-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                  @for (del of stage.deliverables; track del) {
                    <li class="flex items-start gap-1.5">
                      <span aria-hidden="true" class="text-primary">·</span>
                      <span>{{ del }}</span>
                    </li>
                  }
                </ul>
              </article>
            }
          </div>
        </div>

        <!-- Core Architectural Recommendation: One Brain. Multiple Beverage Stations. -->
        <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div class="flex flex-col gap-1 max-w-3xl">
            <span class="font-label text-label-md text-copper">Core Architectural Recommendation</span>
            <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
              One Brain. Multiple Beverage Stations.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              Develop each beverage module independently so a coffee extractor can be upgraded without redesigning
              the boba or smoothie station—powering walk-up kiosks, 24/7 drive-throughs, and flagship beverage houses
              from one shared ZoeBrew platform.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter-md items-stretch">
            <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-secondary">01 · Ordering Channels</span>
              <span class="font-headline text-title-md text-on-surface">App · Walk-Up · Drive-Through</span>
              <span class="font-body text-body-sm text-on-surface-variant">Every guest channel enters one unified order API.</span>
            </div>
            <div class="rounded-xl bg-primary text-on-primary p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-primary-container">02 · Central Orchestrator</span>
              <span class="font-headline text-title-md text-on-primary">ZoeBrew Order &amp; Production Brain</span>
              <span class="font-body text-body-sm text-on-primary-container">Recipes · Scheduling · Inventory · Payment · Quality</span>
            </div>
            <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-copper">03 · Independent Modules</span>
              <span class="font-headline text-title-md text-on-surface">Coffee · Boba &amp; Tea · Smoothies · Mocktails</span>
              <span class="font-body text-body-sm text-on-surface-variant">Modular stations upgrade without rebuilding the fleet.</span>
            </div>
            <div class="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-primary">04 · Verified Handoff</span>
              <span class="font-headline text-title-md text-on-surface">Order Verification &amp; Smart Pickup</span>
              <span class="font-body text-body-sm text-on-surface-variant">Correct drinks · Correct customer · Completed order.</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Closing Vision Banner -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div class="rounded-2xl bg-primary text-on-primary p-gutter-xl md:p-section-sm flex flex-col items-center text-center gap-gutter-md">
          <span class="font-label text-label-md text-on-primary-container tracking-widest uppercase">
            ZoeBrew · Brewing Life.
          </span>
          <h2 class="font-display text-display-md-mobile md:text-display-md text-on-primary max-w-3xl text-balance">
            The Technology Coordinates. The Equipment Crafts. ZoeBrew Delivers.
          </h2>
          <p class="font-body text-body-md md:text-body-lg text-on-primary-container max-w-2xl text-pretty">
            No cashier. No traditional ordering counter. No unnecessary waiting—just beautifully crafted
            beverages prepared transparently before your eyes.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <a
              routerLink="/contact"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-primary hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Discuss Walk-Up Deployment</span>
              <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
            </a>
            <a
              routerLink="/visit-us/kiosk"
              class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-on-primary-container/40 text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150"
            >
              <span class="font-label text-label-lg">Explore 24/7 Drive-Through</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class WalkUp {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Visit Us', path: '/visit-us'},
    {label: 'Walk-Up Kiosk'},
  ];
  readonly heroImage = WALKUP_HERO_IMAGE;
  readonly kioskImages = KIOSK_IMAGES;
  readonly capabilities = WALKUP_CAPABILITIES;
  readonly journeyStages = WALKUP_JOURNEY_STAGES;
  readonly menuCategories = WALKUP_MENU_CATEGORIES;
  readonly customizerDrinks = CUSTOMIZER_DRINKS;
  readonly sizeUpcharges = SIZE_UPCHARGES;
  readonly paymentMethods = PAYMENT_METHODS;
  readonly productionModules = PRODUCTION_MODULES;
  readonly omsCapabilities = OMS_CAPABILITIES;
  readonly omsExample = OMS_ORDER_EXAMPLE;
  readonly ticketStates = OMS_TICKET_STATES;
  readonly qualityChecks = QUALITY_CHECKS;
  readonly pickupModes = PICKUP_MODES;
  readonly mobileSteps = MOBILE_APP_WALKUP_STEPS;
  readonly mobilePerks = MOBILE_APP_PERKS;
  readonly hardwareSpecs = HARDWARE_COMPONENTS;
  readonly softwareLayers = SOFTWARE_LAYERS;
  readonly dashboardDomains = DASHBOARD_DOMAINS;
  readonly foodSafetyControls = FOOD_SAFETY_CONTROLS;
  readonly exceptionPlaybooks = EXCEPTION_PLAYBOOKS;
  readonly rolloutPhases = ROLLOUT_PHASES;

  readonly sizes: readonly ('Small' | 'Medium' | 'Large')[] = ['Small', 'Medium', 'Large'];
  readonly sweetnessLevels: readonly ('Unsweetened' | 'Light' | 'Regular' | 'Extra')[] = [
    'Unsweetened',
    'Light',
    'Regular',
    'Extra',
  ];

  readonly stepTabs: readonly {id: WalkupStepId; label: string}[] = [
    {id: 'welcome', label: '01 Welcome'},
    {id: 'menu', label: '02 Browse Menu'},
    {id: 'customize', label: '03 Customize'},
    {id: 'cart', label: '04 Smart Cart'},
    {id: 'payment', label: '05 Payment'},
  ];

  readonly architectureTabs: readonly {id: ArchitectureTabId; label: string}[] = [
    {id: 'software', label: '5-Layer Software'},
    {id: 'hardware', label: '15-Part Hardware'},
    {id: 'dashboard', label: 'Central Fleet Dashboard'},
  ];

  readonly activeStep = signal<WalkupStepId>('welcome');
  readonly activeModuleId = signal<ProductionModuleId>('coffee');
  readonly activePickupId = signal<PickupModeId>('window');
  readonly activeArchTab = signal<ArchitectureTabId>('software');

  // Interactive Customizer & Cart state
  readonly selectedDrinkId = signal<string>(CUSTOMIZER_DRINKS[0].id);
  readonly selectedSize = signal<'Small' | 'Medium' | 'Large'>('Medium');
  readonly selectedMilk = signal<string>(CUSTOMIZER_DRINKS[0].milks[0]);
  readonly selectedSweetness = signal<'Unsweetened' | 'Light' | 'Regular' | 'Extra'>('Regular');
  readonly selectedModifiers = signal<string[]>(['Additional Matcha']);

  readonly cartItems = signal<WalkupCartItem[]>([
    {
      key: 'iced-vanilla-latte|Medium|Oat Milk|Regular',
      name: 'Iced Vanilla Latte',
      size: 'Medium',
      details: 'Oat Milk · Regular Sweetness',
      unitPrice: 6.25,
      quantity: 3,
    },
    {
      key: 'iced-matcha|Medium|Oat Milk|Light|Strawberry Purée',
      name: 'Iced Matcha Latte',
      size: 'Medium',
      details: 'Oat Milk · Light · Strawberry Purée',
      unitPrice: 7.25,
      quantity: 1,
    },
  ]);

  readonly activeDrink = computed(
    () => CUSTOMIZER_DRINKS.find((d) => d.id === this.selectedDrinkId()) ?? CUSTOMIZER_DRINKS[0],
  );

  readonly liveCustomPrice = computed(() =>
    calculateCustomDrinkPrice({
      drinkId: this.selectedDrinkId(),
      size: this.selectedSize(),
      milk: this.selectedMilk(),
      sweetness: this.selectedSweetness(),
      modifiers: this.selectedModifiers(),
    }),
  );

  readonly totalCartCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly cartSubtotal = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
  );

  readonly cartTax = computed(() => Number((this.cartSubtotal() * 0.085).toFixed(2)));
  readonly cartTotal = computed(() => Number((this.cartSubtotal() + this.cartTax()).toFixed(2)));

  readonly activeModule = computed(() => getProductionModule(this.activeModuleId()));
  readonly activePickup = computed(() => getPickupMode(this.activePickupId()));

  selectStep(step: WalkupStepId): void {
    this.activeStep.set(step);
  }

  selectModule(id: ProductionModuleId): void {
    this.activeModuleId.set(id);
  }

  selectPickupMode(id: PickupModeId): void {
    this.activePickupId.set(id);
  }

  selectArchTab(tab: ArchitectureTabId): void {
    this.activeArchTab.set(tab);
  }

  selectDrinkPreset(id: string): void {
    const preset = CUSTOMIZER_DRINKS.find((d) => d.id === id) ?? CUSTOMIZER_DRINKS[0];
    this.selectedDrinkId.set(preset.id);
    this.selectedMilk.set(preset.milks[0]);
    this.selectedModifiers.set([]);
  }

  selectSize(size: 'Small' | 'Medium' | 'Large'): void {
    this.selectedSize.set(size);
  }

  selectMilk(milk: string): void {
    this.selectedMilk.set(milk);
  }

  selectSweetness(level: 'Unsweetened' | 'Light' | 'Regular' | 'Extra'): void {
    this.selectedSweetness.set(level);
  }

  isModifierSelected(label: string): boolean {
    return this.selectedModifiers().includes(label);
  }

  toggleModifier(label: string): void {
    this.selectedModifiers.update((current) =>
      current.includes(label) ? current.filter((m) => m !== label) : [...current, label],
    );
  }

  addCurrentToCart(): void {
    const drink = this.activeDrink();
    const sortedMods = [...this.selectedModifiers()].sort();
    const key = [
      drink.id,
      this.selectedSize(),
      this.selectedMilk(),
      this.selectedSweetness(),
      sortedMods.join('+'),
    ].join('|');
    const detailsParts = [this.selectedMilk(), this.selectedSweetness(), ...sortedMods];
    this.cartItems.update((cart) =>
      addOrBatchCartItem(cart, {
        key,
        name: drink.name,
        size: this.selectedSize(),
        details: detailsParts.join(' · '),
        unitPrice: this.liveCustomPrice(),
      }),
    );
  }

  incrementCartItem(key: string): void {
    this.cartItems.update((cart) =>
      cart.map((item) => (item.key === key ? {...item, quantity: item.quantity + 1} : item)),
    );
  }

  decrementCartItem(key: string): void {
    this.cartItems.update((cart) =>
      cart
        .map((item) => (item.key === key ? {...item, quantity: item.quantity - 1} : item))
        .filter((item) => item.quantity > 0),
    );
  }
}
