import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {YoutubeVideoFrame} from '../../shared/youtube-video-frame';
import {
  ACCENT_TEXT_CLASS,
  BEVERAGE_CATEGORIES,
  HOME_SIGNATURE_PREVIEW,
  ZOEBREW_IMAGES,
} from '../../data/zoebrew-data';
import {
  HOME_KIOSK_OPTIONS,
  HOME_KIOSK_TIERS,
  KIOSK_IMAGES,
} from '../../data/kiosk-data';
import {ACADEMY_IMAGES, MasterclassId} from '../../data/academy-data';
import {WALKUP_JOURNEY_STAGES} from '../../data/walkup-data';

interface HomeAcademyCard {
  id: string;
  kicker: string;
  title: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
  accentTone: 'primary' | 'secondary' | 'copper';
  masterclassId: MasterclassId;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule, EditorialImage, YoutubeVideoFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- 1. Hero Section -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <!-- Hero Copy -->
          <div class="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-sage-container text-on-sage-container">
              <mat-icon class="text-label-lg" aria-hidden="true">spa</mat-icon>
              <span class="font-label text-label-md">The Modern Beverage House</span>
            </span>

            <div class="flex flex-col gap-gutter-sm">
              <p class="font-label text-label-lg text-secondary uppercase tracking-widest">ZoeBrew</p>
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Brewing Life.
              </h1>
              <p class="font-headline text-title-lg md:text-headline-md text-copper text-balance">
                Beautifully Crafted. Naturally Inspired.
              </p>
            </div>

            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              From expertly crafted coffee and refreshing matcha to colorful boba, botanical creations and
              sophisticated mocktails, discover a world of beverages made to brighten your day.
            </p>

            <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <a
                routerLink="/menu"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap"
              >
                <span class="font-label text-label-lg">Explore Our Menu</span>
              </a>

              <a
                routerLink="/our-story"
                class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-primary text-primary bg-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap"
              >
                <span class="font-label text-label-lg">Discover ZoeBrew</span>
              </a>
            </div>
          </div>

          <!-- Hero Editorial Photography -->
          <div class="lg:col-span-6 relative">
            <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/11]">
              <app-editorial-image
                [src]="images.heroBeverages"
                alt="An editorial spread of ZoeBrew beverages including iced coffee, layered green matcha, hibiscus botanical tea, and a sparkling citrus mocktail"
                loading="eager"
              />
            </div>
            <div class="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-xs">
              <span class="font-label text-label-sm text-on-surface-variant">
                Coffee · Matcha · Boba · Kombucha · Botanicals · Mocktails
              </span>
              <span class="font-label text-label-sm text-secondary">100% Non-Alcoholic House</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Introduction Section -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div class="lg:col-span-5 flex flex-col gap-gutter-sm">
              <span class="font-label text-label-md text-secondary uppercase">Welcome to ZoeBrew</span>
              <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                A Different Kind of Beverage Experience.
              </h2>
            </div>
            <div class="lg:col-span-7 flex flex-col gap-gutter-lg">
              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                ZoeBrew brings together the art of crafting exceptional drinks with the beauty of nature,
                color and creativity. Whether you love coffee, tea, kombucha, smoothies or something
                completely new, there is always something wonderful waiting to be discovered.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-body text-title-sm text-primary">Every Drink</span>
                  <span class="font-body text-body-sm text-on-surface-variant">Deserves creativity &amp; care.</span>
                </div>
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-body text-title-sm text-secondary">Every Sip</span>
                  <span class="font-body text-body-sm text-on-surface-variant">Deserves honest quality.</span>
                </div>
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-body text-title-sm text-copper">Every Visit</span>
                  <span class="font-body text-body-sm text-on-surface-variant">Should feel genuinely special.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2b. 24/7 Automated Drive-Through Kiosk Feature -->
      <section id="automated-kiosk" class="border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <!-- Top Split: Copy + Compact 1/4-Size Kiosk Photo -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div class="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-sage-container text-on-sage-container">
                <mat-icon class="text-label-lg" aria-hidden="true">schedule</mat-icon>
                <span class="font-label text-label-md">Open 24/7 · Automated Drive-Through</span>
              </span>

              <div class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-md text-secondary uppercase tracking-wider">
                  The Modern Beverage House. Reimagined.
                </span>
                <h2 class="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                  Order by Phone or Touchscreen. Never Leave Your Car.
                </h2>
              </div>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                ZoeBrew's ultra-compact, fully automated drive-through kiosks craft espresso, ceremonial
                matcha, boba, smoothies, kombucha, and botanical mocktails around the clock—combining
                house-crafted quality with effortless drive-up speed.
              </p>

              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
                <a
                  routerLink="/visit-us/kiosk"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <mat-icon class="text-title-md" aria-hidden="true">directions_car</mat-icon>
                  <span class="font-label text-label-lg">Explore Kiosk Locations</span>
                </a>

                <a
                  routerLink="/menu"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-primary text-primary bg-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span class="font-label text-label-lg">Preview Drive-Through Menu</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div class="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[16/10]">
                <app-editorial-image
                  [src]="kioskImages.exteriorHero"
                  alt="Ultra-compact ZoeBrew 24/7 automated drive-through micro-kiosk in botanical green and brushed copper beside a sedan in the pickup lane"
                />
              </div>
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-xs">
                <span class="font-label text-label-sm text-on-surface-variant">
                  Early Morning Coffee · Midday Matcha · Late-Night Refreshers
                </span>
                <span class="font-label text-label-sm text-copper">
                  Zero Dining Room · 100% Drive-Up
                </span>
              </div>
            </div>
          </div>

          <!-- Middle Row: Option A (Mobile App) & Option B (Kiosk Touchscreen) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            @for (option of kioskOptions; track option.id) {
              <article class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-xs flex flex-col justify-between gap-gutter-md">
                <div class="flex flex-col gap-gutter-md">
                  <div class="flex items-start justify-between gap-gutter-md">
                    <div class="flex flex-col gap-1">
                      <span
                        class="font-label text-label-sm uppercase tracking-wider"
                        [class]="option.accentTone === 'secondary' ? 'text-secondary' : 'text-copper'"
                      >
                        {{ option.eyebrow }}
                      </span>
                      <h3 class="font-headline text-headline-sm md:text-headline-md text-on-surface">
                        {{ option.title }}
                      </h3>
                    </div>

                    <span
                      class="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                      [class]="
                        option.accentTone === 'secondary'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-copper-container text-on-copper-container'
                      "
                      aria-hidden="true"
                    >
                      <mat-icon class="text-title-lg">{{ option.icon }}</mat-icon>
                    </span>
                  </div>

                  <p class="font-body text-body-md text-on-surface-variant text-pretty">
                    {{ option.summary }}
                  </p>
                </div>

                <ol class="flex flex-col gap-2.5 pt-gutter-md border-t border-outline-variant/70">
                  @for (step of option.steps; track step.number) {
                    <li class="flex items-baseline gap-gutter-sm">
                      <span
                        class="font-label text-label-sm tabular-nums shrink-0"
                        [class]="option.accentTone === 'secondary' ? 'text-secondary' : 'text-copper'"
                      >
                        {{ step.number }}
                      </span>
                      <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                        {{ step.text }}
                      </span>
                    </li>
                  }
                </ol>
              </article>
            }
          </div>

          <!-- Bottom Row: 3 Compact Kiosk Formats -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            @for (tier of kioskTiers; track tier.id) {
              <a
                routerLink="/visit-us/kiosk"
                class="group rounded-2xl bg-surface-container-low border border-outline-variant hover:border-primary p-gutter-lg flex flex-col gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <span
                  class="font-label text-label-sm uppercase tracking-wider"
                  [class]="
                    tier.accentTone === 'primary'
                      ? 'text-primary'
                      : tier.accentTone === 'secondary'
                        ? 'text-secondary'
                        : 'text-copper'
                  "
                >
                  {{ tier.label }}
                </span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ tier.description }}
                </p>
              </a>
            }
          </div>

        </div>
      </section>

      <!-- 2c. Automated Walk-Up Kiosk Summary + Video -->
      <section id="walk-up-kiosk" class="bg-surface-container-low border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <!-- Left: Walk-Up Kiosk Summary -->
            <div class="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-md text-secondary">
                <span>Visit Us</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>Automated Walk-Up Kiosk System</span>
              </div>

              <h2 class="font-display text-display-md-mobile md:text-display-lg text-primary text-balance">
                Walk Up. Order. Watch It Craft.
              </h2>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                A miniature automated beverage factory wrapped in a warm ZoeBrew café experience.
                Guests walk up, customize espresso, matcha, boba, smoothies, or zero-proof
                mocktails, pay seamlessly, and collect everything without a cashier or conventional
                counter.
              </p>

              <!-- 3-Column Walk-Up Highlights -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md w-full pt-gutter-xs">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-primary uppercase tracking-wider">
                    5 Modular Stations
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    Espresso, matcha, boba, smoothies &amp; botanicals crafted in parallel.
                  </span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-secondary uppercase tracking-wider">
                    QR Cup Verification
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    Every drink tracked and sensor-checked before release.
                  </span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-copper uppercase tracking-wider">
                    Smart Pickup Bay
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    Scan app or receipt to collect from climate-controlled lockers.
                  </span>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
                <a
                  routerLink="/visit-us/walk-up"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <mat-icon class="text-title-md" aria-hidden="true">touch_app</mat-icon>
                  <span class="font-label text-label-lg">Explore Walk-Up Kiosk</span>
                </a>

                <a
                  routerLink="/contact"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span class="font-label text-label-lg">Partner With ZoeBrew</span>
                </a>
              </div>

              <!-- 6-Stage Walk-Up Journey Strip -->
              <div class="w-full pt-gutter-md mt-gutter-xs border-t border-outline-variant flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm text-on-surface">
                @for (stage of walkupStages; track stage; let last = $last) {
                  <span>{{ stage }}</span>
                  @if (!last) {
                    <span aria-hidden="true" class="text-copper">→</span>
                  }
                }
              </div>
            </div>

            <!-- Right: Walk-Up Kiosk Interactive Video Frame -->
            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <app-youtube-video-frame
                videoUrl="https://youtu.be/uCV6XlQ6odM"
                title="ZoeBrew Automated Walk-Up Kiosk Experience"
              />
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant px-1">
                <span>No Cashier · No Conventional Ordering Counter</span>
                <span class="text-copper">Touchscreen &amp; ZoeBrew Mobile App</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Explore Our World (8 Beverage Categories) -->
      <section id="world" class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div class="flex flex-col gap-gutter-sm max-w-prose">
            <span class="font-label text-label-md text-copper uppercase">Explore Our World</span>
            <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Eight Worlds of Flavor.
            </h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              From morning espresso to afternoon matcha, cultured kombucha, colorful boba, and floral
              non-alcoholic mocktails.
            </p>
          </div>
          <a
            routerLink="/signature-creations"
            class="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>See Signature Creations</span>
            <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          @for (category of categories; track category.id) {
            <a
              [routerLink]="['/menu', category.id]"
              class="group h-full flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 ease-out"
            >
              <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <app-editorial-image
                  [src]="category.imageUrl"
                  [alt]="category.imageAlt"
                  imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </div>
              <div class="flex flex-col gap-gutter-xs p-gutter-lg flex-1">
                <header class="flex items-center justify-between gap-gutter-sm">
                  <h3 class="font-headline text-title-lg text-on-surface">{{ category.name }}</h3>
                  <mat-icon
                    class="text-title-md text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </mat-icon>
                </header>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ category.description }}
                </p>
              </div>
            </a>
          }
        </div>
      </section>

      <!-- 4. Signature Creations (Illustrative Showcase) -->
      <section id="signatures" class="bg-surface-container border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
            <div class="flex flex-col gap-gutter-sm max-w-prose">
              <span class="font-label text-label-md text-secondary uppercase">Signature Creations</span>
              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Discover Your Next Favorite.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                A preview of ZoeBrew's creative spirit. Shown below as illustrative concepts while final
                house recipes are finalized.
              </p>
            </div>
            <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-gold-container text-on-gold-container self-start md:self-auto shrink-0">
              <mat-icon class="text-label-lg" aria-hidden="true">auto_awesome</mat-icon>
              <span class="font-label text-label-md">Illustrative Preview</span>
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            @for (item of signaturePreview; track item.id) {
              <a
                [routerLink]="item.linkedCategory === 'all' ? ['/menu'] : ['/menu', item.linkedCategory]"
                class="group h-full flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              >
                <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                  <app-editorial-image
                    [src]="item.imageUrl"
                    [alt]="item.imageAlt"
                    imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                </div>
                <div class="flex flex-col gap-gutter-sm p-gutter-lg flex-1">
                  <header class="flex flex-col gap-gutter-xs">
                    <span class="font-label text-label-sm uppercase" [class]="accentClass[item.accentTone]">
                      {{ item.kicker }}
                    </span>
                    <h3 class="font-headline text-title-lg text-on-surface">{{ item.name }}</h3>
                  </header>
                  <p class="font-body text-body-md text-on-surface-variant text-pretty">
                    {{ item.description }}
                  </p>
                </div>
              </a>
            }
          </div>
        </div>
      </section>

      <!-- 5. The ZoeBrew Philosophy -->
      <section id="philosophy" class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6">
            <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[4/3]">
              <app-editorial-image
                [src]="images.storyCraft"
                alt="Handcrafted ceremonial matcha and botanical beverage preparation in a sunlit cafe"
              />
            </div>
          </div>

          <div class="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm">
              <span class="font-label text-label-md text-primary uppercase">The ZoeBrew Philosophy</span>
              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Beauty Meets Craftsmanship.
              </h2>
            </div>

            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Zoe represents the beauty, creativity and expressive spirit behind our brand. Brew represents
              the craft, precision and passion that go into every creation. Together, they form ZoeBrew —
              a celebration of beautifully crafted beverages and the joy of discovering something new.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <div class="p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
                <span class="font-label text-label-md text-rose uppercase">ZOE — Beauty</span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Botanical inspiration, color, warmth, hospitality, and expressive visual appeal.
                </p>
              </div>
              <div class="p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
                <span class="font-label text-label-md text-secondary uppercase">BREW — Craft</span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Skill, precision, quality ingredients, confidence, and substance in every pour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5b. ZoeBrew Academy Section -->
      <section id="academy" class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div class="lg:col-span-6 flex flex-col justify-center items-start gap-gutter-md">
              <span class="font-label text-label-md text-secondary uppercase">
                ZoeBrew Academy · Learn the Art of Beverage Craft
              </span>

              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Master the Craft Behind Every Cup.
              </h2>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Step inside our complete beverage craft training manual. From dialed espresso ratios and
                ceremonial matcha whisking to botanical infusions, zero-proof mixology, and sensory
                calibration—learn how ZoeBrew turns curiosity into repeatable house excellence.
              </p>

              <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-sm text-on-surface-variant">
                <span class="text-primary font-semibold tabular-nums">10 Masterclasses</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span class="tabular-nums">100 Recipe Coaching Maps</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span>Interactive Sensory Lab</span>
              </div>

              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
                <a
                  routerLink="/our-story/academy"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <mat-icon class="text-title-md" aria-hidden="true">school</mat-icon>
                  <span class="font-label text-label-lg">Explore ZoeBrew Academy</span>
                </a>

                <a
                  routerLink="/our-story/academy/masterclasses/creative-coffee"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-primary text-primary bg-surface hover:bg-surface-container-lowest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span class="font-label text-label-lg">Start Masterclass 01</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container shadow-sm aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-80">
                <app-editorial-image
                  [src]="academyImages.heroBaristaCraft"
                  alt="ZoeBrew craftsperson pouring velvety microfoam beside precision scale, bamboo matcha whisk, and botanical infusion carafes"
                />
              </div>
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-xs">
                <span class="font-label text-label-sm text-on-surface-variant">
                  Pour Control · Precision Weighing · Ceremonial Whisking · Botanical Infusions
                </span>
                <span class="font-label text-label-sm text-copper">Open-Book Training Manual</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            @for (card of academyHighlights; track card.id) {
              <a
                [routerLink]="['/our-story/academy/masterclasses', card.masterclassId]"
                class="group h-full flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 ease-out"
              >
                <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                  <app-editorial-image
                    [src]="card.imageUrl"
                    [alt]="card.imageAlt"
                    imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                </div>
                <div class="flex flex-col gap-gutter-xs p-gutter-lg flex-1">
                  <div class="flex items-center justify-between gap-gutter-sm">
                    <span class="font-label text-label-sm uppercase" [class]="accentClass[card.accentTone]">
                      {{ card.kicker }}
                    </span>
                    <mat-icon
                      class="text-title-md text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </mat-icon>
                  </div>
                  <h3 class="font-headline text-title-lg text-on-surface">{{ card.title }}</h3>
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                    {{ card.detail }}
                  </p>
                </div>
              </a>
            }
          </div>
        </div>
      </section>

      <!-- 5c. The Complete Guide to Zero-Proof Mixology Spotlight + Video -->
      <section
        id="zero-proof-mixology-guide"
        aria-label="The Complete Guide to Zero-Proof Mixology"
        class="bg-surface border-b border-outline-variant"
      >
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <!-- Left: Flagship Beginner's Guide Overview -->
            <div class="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-1 font-label text-label-md uppercase">
                <span class="text-rose font-semibold">Start Here · Flagship Beginner’s Guide</span>
                <span aria-hidden="true" class="text-outline">·</span>
                <span class="text-on-surface-variant">10 Chapters · 18 min read</span>
              </div>

              <h2 class="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                The Complete Guide to Zero-Proof Mixology.
              </h2>

              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                New to beverage craft? Start with our complete beginner’s handbook—covering the
                5-part punch blueprint, essential bar tools, ice dilution physics, shaking vs.
                stirring, velvety aquafaba dry-shaking, house syrups, the Three-Glass Balance
                Workshop, and three frameworks for inventing original drinks.
              </p>

              <!-- 3-Column Guide Highlights -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md w-full pt-gutter-xs">
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-rose uppercase tracking-wider">
                    5-Part Blueprint
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    Backbone, sweetener, fresh acid, spice aromatics &amp; lengthener.
                  </span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-primary uppercase tracking-wider">
                    Technique &amp; Foam
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    Ice dilution physics, shaking vs. stirring &amp; aquafaba dry-shake.
                  </span>
                </div>
                <div class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-copper uppercase tracking-wider">
                    Palate Calibration
                  </span>
                  <span class="font-body text-body-sm text-on-surface-variant text-pretty">
                    8-syrup playbook, 2 foam recipes &amp; 3-Glass Balance Workshop.
                  </span>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
                <a
                  routerLink="/our-story/blog/complete-guide-zero-proof-mixology"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <mat-icon class="text-title-md" aria-hidden="true">menu_book</mat-icon>
                  <span class="font-label text-label-lg">Read the Complete Guide</span>
                  <mat-icon class="text-title-md" aria-hidden="true">arrow_forward</mat-icon>
                </a>

                <a
                  routerLink="/menu/mocktails"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                >
                  <span class="font-label text-label-lg">Browse Zero-Proof Mocktails</span>
                </a>
              </div>
            </div>

            <!-- Right: Companion Video Frame -->
            <div class="lg:col-span-6 flex flex-col gap-gutter-sm">
              <app-youtube-video-frame
                [videoUrl]="mixologyGuideVideoUrl"
                title="The Complete Guide to Zero-Proof Mixology"
              />
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-on-surface-variant px-1">
                <span>100% Non-Alcoholic Craft · Home Bar &amp; Café Fundamentals</span>
                <span class="text-rose">ZoeBrew Academy · Mixology 101</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Closing Call to Action -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="rounded-xl bg-primary text-on-primary px-gutter-xl py-section-sm md:py-section-lg flex flex-col items-center text-center gap-gutter-lg">
          <span class="font-label text-label-md text-on-primary-container uppercase">Brewing Life.</span>
          <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-primary max-w-2xl text-balance">
            Life Is Better with Something Wonderful to Sip.
          </h2>
          <a
            routerLink="/menu"
            class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-primary hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-150 ease-out"
          >
            <mat-icon class="text-title-md" aria-hidden="true">local_cafe</mat-icon>
            <span class="font-label text-label-lg">Explore The Menu</span>
          </a>
        </div>
      </section>
    </div>
  `,
})
export class Home {
  readonly images = ZOEBREW_IMAGES;
  readonly academyImages = ACADEMY_IMAGES;
  readonly kioskImages = KIOSK_IMAGES;
  readonly kioskOptions = HOME_KIOSK_OPTIONS;
  readonly kioskTiers = HOME_KIOSK_TIERS;
  readonly walkupStages = WALKUP_JOURNEY_STAGES;
  readonly categories = BEVERAGE_CATEGORIES;
  readonly signaturePreview = HOME_SIGNATURE_PREVIEW;
  readonly accentClass = ACCENT_TEXT_CLASS;
  readonly mixologyGuideVideoUrl = 'https://youtu.be/aKsf75t16GA';

  readonly academyHighlights: readonly HomeAcademyCard[] = [
    {
      id: 'espresso-craft',
      kicker: 'Masterclass 01 · Coffee',
      title: 'Espresso & Milk Science',
      detail: 'Dial in 18–20 g doses, 1:2 extraction curves, and glossy microfoam across dairy and plant milks.',
      imageUrl: ACADEMY_IMAGES.espressoDial,
      imageAlt: 'Tiger-striped espresso extracting from a bottomless portafilter onto a precision digital scale',
      accentTone: 'copper',
      masterclassId: 'creative-coffee',
    },
    {
      id: 'matcha-craft',
      kicker: 'Masterclass 04 · Matcha',
      title: 'Ceremonial Matcha & Green Tea',
      detail: 'Sift emerald powder, whisk clump-free jade microfoam at 70–80°C, and balance delicate tea curves.',
      imageUrl: ACADEMY_IMAGES.matchaWhisk,
      imageAlt: 'Overhead editorial view of vibrant ceremonial matcha being whisked with a bamboo chasen',
      accentTone: 'primary',
      masterclassId: 'matcha-green-tea',
    },
    {
      id: 'mocktail-craft',
      kicker: 'Masterclass 07 · Mixology',
      title: 'Zero-Proof Mixology',
      detail: 'Build adult, layered non-alcoholic coupes with structured citrus, bitters alternatives, and expressed oils.',
      imageUrl: ACADEMY_IMAGES.mocktailCraft,
      imageAlt: 'Hands expressing pink grapefruit zest over a ruby hibiscus mocktail beside copper shaker tins',
      accentTone: 'secondary',
      masterclassId: 'mocktails',
    },
  ];
}
