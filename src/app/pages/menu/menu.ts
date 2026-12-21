import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {EditorialImage} from '../../shared/editorial-image';
import {
  ACCENT_TEXT_CLASS,
  MENU_FILTERS,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../../data/zoebrew-data';

@Component({
  selector: 'app-menu',
  imports: [MatIconModule, EditorialImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeDetail()',
  },
  template: `
    <div class="page-enter">
      <!-- Page Header -->
      <section class="max-w-7xl mx-auto px-page-margin pt-section-sm pb-gutter-xl">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div class="flex flex-col gap-gutter-sm max-w-prose">
            <span class="font-label text-label-md text-secondary uppercase">Brewing Life · Complete Menu</span>
            <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Our Menu.
            </h1>
            <p class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Every drink is crafted to order and 100% non-alcoholic. Browse our house recipes, botanical
              ingredients, dietary notes, and pricing below.
            </p>
          </div>
          <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-sage-container text-on-sage-container self-start lg:self-auto shrink-0">
            <mat-icon class="text-label-lg" aria-hidden="true">spa</mat-icon>
            <span class="font-label text-label-md">100% Non-Alcoholic · Made to Order</span>
          </span>
        </div>

        <!-- Category Filter Chips -->
        <div
          class="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter menu by category"
        >
          @for (filter of filters; track filter.id) {
            <button
              type="button"
              (click)="selectFilter(filter.id)"
              [attr.aria-pressed]="selectedCategory() === filter.id"
              class="inline-flex items-center px-gutter-md py-gutter-sm rounded-full whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
              [class]="
                selectedCategory() === filter.id
                  ? 'bg-primary text-on-primary border border-primary'
                  : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
              "
            >
              <span class="font-label text-label-md">{{ filter.label }}</span>
            </button>
          }
        </div>
      </section>

      <!-- Menu Product Grid -->
      <section class="max-w-7xl mx-auto px-page-margin pb-section-lg">
        <div class="mb-gutter-lg flex items-center justify-between gap-gutter-md">
          <p class="font-label text-label-sm text-on-surface-variant tabular-nums">
            Showing {{ filteredItems().length }}
            {{ filteredItems().length === 1 ? 'offering' : 'offerings' }}
          </p>
          @if (selectedCategory() !== 'all') {
            <button
              type="button"
              (click)="selectFilter('all')"
              class="font-label text-label-sm text-primary hover:text-secondary underline underline-offset-4 transition-colors"
            >
              Clear filter
            </button>
          }
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          @for (item of filteredItems(); track item.id) {
            <button
              type="button"
              (click)="openDetail(item)"
              class="group h-full w-full text-left flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            >
              <div class="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <app-editorial-image
                  [src]="item.imageUrl"
                  [alt]="item.imageAlt"
                  imgClass="group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </div>
              <div class="flex flex-col justify-between gap-gutter-md p-gutter-lg flex-1 w-full">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm uppercase" [class]="accentClass[item.accentTone]">
                    {{ item.categoryLabel }}
                  </span>
                  <div class="flex items-baseline justify-between gap-gutter-sm">
                    <h2 class="font-headline text-title-lg text-on-surface">{{ item.name }}</h2>
                    <span class="font-label text-title-md font-semibold text-primary tabular-nums shrink-0">
                      \${{ formatPrice(item.price) }}
                    </span>
                  </div>
                  <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                    {{ item.description }}
                  </p>
                </div>
                <div class="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span class="font-label text-label-sm text-on-surface-variant">{{ item.serving }}</span>
                  <span
                    class="font-label text-label-sm"
                    [class]="item.dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'"
                  >
                    {{ item.dietary }}
                  </span>
                </div>
              </div>
            </button>
          }
        </div>
      </section>

      <!-- Tasting Notes Detail Modal -->
      @if (activeItem(); as item) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="'menu-detail-title-' + item.id"
        >
          <button
            type="button"
            tabindex="-1"
            aria-label="Close tasting notes"
            (click)="closeDetail()"
            class="absolute inset-0 bg-on-surface/50 backdrop-blur-[2px] border-0 cursor-default"
          ></button>
          <div class="relative z-10 w-full max-w-2xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-md overflow-hidden max-h-[90vh] flex flex-col">
            <div class="aspect-[16/9] w-full bg-surface-container overflow-hidden relative shrink-0">
              <app-editorial-image [src]="item.imageUrl" [alt]="item.imageAlt" loading="eager" />
              <button
                type="button"
                (click)="closeDetail()"
                aria-label="Close tasting notes"
                class="absolute top-gutter-md right-gutter-md inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/95 text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              >
                <mat-icon class="text-title-md" aria-hidden="true">close</mat-icon>
              </button>
            </div>

            <div class="p-gutter-lg md:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-md">
              <div class="flex flex-col gap-gutter-xs">
                <span class="font-label text-label-sm uppercase" [class]="accentClass[item.accentTone]">
                  {{ item.categoryLabel }}
                </span>
                <div class="flex items-baseline justify-between gap-gutter-md">
                  <h2
                    [id]="'menu-detail-title-' + item.id"
                    class="font-headline text-headline-md text-on-surface"
                  >
                    {{ item.name }}
                  </h2>
                  <span class="font-label text-title-lg font-semibold text-primary tabular-nums shrink-0">
                    \${{ formatPrice(item.price) }}
                  </span>
                </div>
              </div>

              <p class="font-body text-body-md text-on-surface-variant text-pretty">
                {{ item.description }}
              </p>

              @if (item.notes && item.notes.length > 0) {
                <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                  <span class="font-label text-label-sm text-on-surface uppercase">Key Ingredients</span>
                  <div class="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-body text-body-sm text-on-surface-variant">
                    @for (note of item.notes; track note; let last = $last) {
                      <span>{{ note }}</span>
                      @if (!last) {
                        <span aria-hidden="true" class="text-outline">·</span>
                      }
                    }
                  </div>
                </div>
              }

              <div class="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                <div class="flex flex-wrap items-center gap-x-gutter-sm font-label text-label-sm text-on-surface-variant">
                  <span>{{ item.serving }}</span>
                  <span aria-hidden="true" class="text-outline">·</span>
                  <span [class]="item.dietaryTone === 'secondary' ? 'text-secondary' : 'text-primary'">
                    {{ item.dietary }}
                  </span>
                  @if (item.caffeine) {
                    <span aria-hidden="true" class="text-outline">·</span>
                    <span>{{ item.caffeine }}</span>
                  }
                </div>
                <button
                  type="button"
                  (click)="closeDetail()"
                  class="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors"
                >
                  <span class="font-label text-label-md">Done</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class Menu {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly filters = MENU_FILTERS;
  readonly accentClass = ACCENT_TEXT_CLASS;

  readonly selectedCategory = signal<MenuCategoryId>('all');
  readonly activeItem = signal<MenuItem | null>(null);

  readonly filteredItems = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === category);
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const param = params.get('category');
      const isValid = MENU_FILTERS.some((f) => f.id === param);
      this.selectedCategory.set(isValid ? (param as MenuCategoryId) : 'all');
    });
  }

  selectFilter(id: MenuCategoryId): void {
    this.selectedCategory.set(id);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: id === 'all' ? {} : { category: id },
      replaceUrl: true,
    });
  }

  formatPrice(value: number): string {
    return value.toFixed(2);
  }

  openDetail(item: MenuItem): void {
    this.activeItem.set(item);
  }

  closeDetail(): void {
    this.activeItem.set(null);
  }
}
