import {ChangeDetectionStrategy, Component} from '@angular/core';
import {EditorialImage} from '../../shared/editorial-image';
import {ZOEBREW_IMAGES} from '../../data/zoebrew-data';

@Component({
  selector: 'app-our-story',
  imports: [EditorialImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Story Hero -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-section-sm md:pb-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div class="lg:col-span-6 flex flex-col gap-gutter-md">
            <span class="font-label text-label-md text-secondary uppercase">Brewing Life · Our Story</span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              The Story of ZoeBrew.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              ZoeBrew was born from a simple conviction: a beverage house can be more than a coffee shop, a
              juice bar, or a tea counter. It can be a welcoming destination where beauty meets
              craftsmanship in every cup.
            </p>
          </div>
          <div class="lg:col-span-6">
            <div class="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low shadow-sm aspect-[4/3]">
              <app-editorial-image
                [src]="images.storyCraft"
                alt="Handcrafted ceremonial matcha and botanical beverage preparation"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Dual Brand Philosophy: ZOE + BREW -->
      <section class="bg-surface-container-low border-y border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <!-- ZOE -->
            <div class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
              <span class="font-label text-label-md text-rose uppercase">ZOE — Beauty</span>
              <h2 class="font-display italic text-display-md-mobile md:text-display-md text-on-surface">
                Expressive &amp; Botanical.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Zoe represents the expressive, welcoming spirit behind our house—bringing warmth, color, and
                natural grace to every detail.
              </p>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li class="font-body text-body-sm text-on-surface">Beauty &amp; elegance</li>
                <li class="font-body text-body-sm text-on-surface">Creativity &amp; imagination</li>
                <li class="font-body text-body-sm text-on-surface">Flowers &amp; botanicals</li>
                <li class="font-body text-body-sm text-on-surface">Warmth &amp; hospitality</li>
              </ul>
            </div>

            <!-- BREW -->
            <div class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
              <span class="font-label text-label-md text-secondary uppercase">BREW — Craftsmanship</span>
              <h2 class="font-headline text-display-md-mobile md:text-display-md text-on-surface">
                Confident &amp; Precise.
              </h2>
              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                Brew represents the discipline and technical care behind every pour—honoring honest
                ingredients, technique, and substance.
              </p>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <li class="font-body text-body-sm text-on-surface">Craftsmanship &amp; skill</li>
                <li class="font-body text-body-sm text-on-surface">Precision &amp; detail</li>
                <li class="font-body text-body-sm text-on-surface">Quality ingredients</li>
                <li class="font-body text-body-sm text-on-surface">Energy &amp; substance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div class="p-gutter-xl rounded-xl bg-primary text-on-primary flex flex-col justify-between gap-gutter-md">
            <span class="font-label text-label-md text-on-primary-container uppercase">Our Mission</span>
            <p class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              “To bring people together through beautifully crafted beverages, creative flavors and memorable
              experiences.”
            </p>
          </div>

          <div class="p-gutter-xl rounded-xl bg-secondary text-on-secondary flex flex-col justify-between gap-gutter-md">
            <span class="font-label text-label-md text-secondary-container uppercase">Our Vision</span>
            <p class="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary text-balance">
              “To build a modern beverage destination where everyone can discover something they love.”
            </p>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class OurStory {
  readonly images = ZOEBREW_IMAGES;
}
