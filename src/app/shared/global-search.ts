import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {GlobalSearchState} from './global-search-state';
import {
  SEARCH_GROUPS,
  SearchEntry,
  SearchGroupId,
  groupSearchResults,
  searchSite,
} from '../data/site-search';

@Component({
  selector: 'app-global-search',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onDocumentKeydown($event)',
  },
  template: `
    @if (searchState.isOpen()) {
      <div
        class="fixed inset-0 z-[70] flex items-start justify-center px-gutter-md pt-14 sm:pt-20 pb-gutter-lg"
        role="dialog"
        aria-modal="true"
        aria-label="Search ZoeBrew"
        data-testid="global-search-dialog"
      >
        <!-- Backdrop Scrim -->
        <button
          type="button"
          tabindex="-1"
          aria-label="Close search"
          (click)="close()"
          class="absolute inset-0 bg-on-surface/55 backdrop-blur-[2px] border-0 cursor-default"
        ></button>

        <!-- Command Palette Panel -->
        <div
          class="relative z-10 w-full max-w-2xl rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden flex flex-col max-h-[82vh]"
        >
          <!-- Search Input Row -->
          <div class="px-gutter-lg py-3.5 border-b border-outline-variant flex items-center gap-gutter-sm">
            <mat-icon class="text-title-lg text-primary shrink-0" aria-hidden="true">search</mat-icon>
            <label for="zoebrew-global-search-input" class="sr-only">
              Search menu, 100 recipes, Academy masterclasses, blog stories, and pages
            </label>
            <input
              #searchInput
              id="zoebrew-global-search-input"
              data-testid="global-search-input"
              type="search"
              autocomplete="off"
              [formControl]="queryControl"
              placeholder="Search drinks, 100 recipes (e.g. 04.01), masterclasses, blog, or pages..."
              class="w-full bg-transparent font-body text-body-md text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none"
            />
            @if (query().length > 0) {
              <button
                type="button"
                (click)="clearQuery()"
                aria-label="Clear search text"
                class="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors shrink-0"
              >
                <mat-icon class="text-body-md" aria-hidden="true">close</mat-icon>
              </button>
            }
            <button
              type="button"
              (click)="close()"
              class="px-2 py-1 rounded-md border border-outline-variant bg-surface font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
            >
              ESC
            </button>
          </div>

          <!-- Architectural Group Filter Bar -->
          <div
            role="tablist"
            aria-label="Filter search results by section"
            class="px-gutter-lg border-b border-outline-variant bg-surface-container-low/50 flex items-center gap-gutter-md overflow-x-auto shrink-0"
          >
            @for (group of groups; track group.id) {
              @let isSelected = activeGroup() === group.id;
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="isSelected"
                (click)="selectGroup(group.id)"
                class="inline-flex items-center gap-1.5 py-2.5 border-b-2 font-label text-label-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                [class]="
                  isSelected
                    ? 'border-primary text-primary font-semibold'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                "
              >
                <mat-icon class="text-body-sm" aria-hidden="true">{{ group.icon }}</mat-icon>
                <span>{{ group.label }}</span>
              </button>
            }
          </div>

          <!-- Results List -->
          <div
            role="listbox"
            aria-label="Search results"
            class="overflow-y-auto flex-1 p-gutter-md flex flex-col gap-gutter-md"
            data-testid="global-search-results"
          >
            @if (flatResults().length === 0) {
              <div class="py-10 px-gutter-md text-center flex flex-col items-center gap-2">
                <mat-icon class="text-display-sm text-on-surface-variant" aria-hidden="true">
                  search_off
                </mat-icon>
                <p class="font-headline text-title-md text-on-surface">
                  No matches for “{{ query() }}”
                </p>
                <p class="font-body text-body-sm text-on-surface-variant max-w-sm">
                  Try searching a beverage name like “Matcha”, a recipe code like “04.01”, a botanical like “Yuzu”, or “Sensory Lab”.
                </p>
              </div>
            } @else {
              @if (query().trim().length === 0 && activeGroup() === 'all') {
                <p class="px-2 font-label text-label-sm text-on-surface-variant uppercase">
                  Quick Destinations
                </p>
              }

              @for (section of groupedResults(); track section.group) {
                <div class="flex flex-col gap-1">
                  @if (query().trim().length > 0 || activeGroup() !== 'all') {
                    <div class="px-2 py-1 flex items-center justify-between">
                      <span class="font-label text-label-sm text-secondary uppercase">
                        {{ section.label }}
                      </span>
                      <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
                        {{ section.items.length }}
                      </span>
                    </div>
                  }

                  @for (entry of section.items; track entry.id) {
                    @let flatIdx = getFlatIndex(entry.id);
                    @let isHighlighted = highlightedIndex() === flatIdx;
                    <button
                      type="button"
                      role="option"
                      [attr.aria-selected]="isHighlighted"
                      data-testid="search-result-item"
                      (mouseenter)="setHighlighted(flatIdx)"
                      (click)="navigateTo(entry)"
                      class="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-gutter-sm transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      [class]="
                        isHighlighted
                          ? 'bg-surface-container-low text-primary'
                          : 'bg-transparent text-on-surface hover:bg-surface-container-low/70'
                      "
                    >
                      <span
                        class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                        [class]="
                          isHighlighted
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface text-primary border-outline-variant'
                        "
                      >
                        <mat-icon class="text-title-sm" aria-hidden="true">{{ entry.icon }}</mat-icon>
                      </span>

                      <span class="flex flex-col min-w-0 flex-1">
                        <span class="font-headline text-title-sm text-on-surface truncate">
                          {{ entry.title }}
                        </span>
                        <span class="font-body text-label-sm text-on-surface-variant truncate">
                          {{ entry.subtitle }}
                        </span>
                      </span>

                      @if (entry.meta) {
                        <span class="hidden sm:inline font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                          {{ entry.meta }}
                        </span>
                      }
                      <mat-icon class="text-body-md text-on-surface-variant shrink-0" aria-hidden="true">
                        arrow_forward
                      </mat-icon>
                    </button>
                  }
                </div>
              }
            }
          </div>

          <!-- Palette Footer Hints -->
          <div
            class="px-gutter-lg py-2.5 border-t border-outline-variant bg-surface-container-low/60 flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-on-surface-variant shrink-0"
          >
            <div class="flex items-center gap-gutter-md">
              <span class="inline-flex items-center gap-1">
                <kbd class="px-1.5 py-0.5 rounded border border-outline-variant bg-surface text-on-surface">↑</kbd>
                <kbd class="px-1.5 py-0.5 rounded border border-outline-variant bg-surface text-on-surface">↓</kbd>
                <span>Navigate</span>
              </span>
              <span class="inline-flex items-center gap-1">
                <kbd class="px-1.5 py-0.5 rounded border border-outline-variant bg-surface text-on-surface">↵</kbd>
                <span>Open Page</span>
              </span>
            </div>
            <span class="tabular-nums">
              {{ flatResults().length }} {{ flatResults().length === 1 ? 'result' : 'results' }}
            </span>
          </div>
        </div>
      </div>
    }
  `,
})
export class GlobalSearch {
  readonly searchState = inject(GlobalSearchState);
  private readonly router = inject(Router);

  readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  readonly groups = SEARCH_GROUPS;
  readonly activeGroup = signal<SearchGroupId>('all');
  readonly highlightedIndex = signal(0);

  readonly queryControl = new FormControl('', {nonNullable: true});
  readonly query = toSignal(this.queryControl.valueChanges.pipe(startWith('')), {
    initialValue: '',
  });

  readonly flatResults = computed<readonly SearchEntry[]>(() =>
    searchSite(this.query(), this.activeGroup(), 28),
  );

  readonly groupedResults = computed(() => groupSearchResults(this.flatResults()));

  private readonly flatIndexMap = computed(() => {
    const map = new Map<string, number>();
    const results = this.flatResults();
    for (let i = 0; i < results.length; i++) {
      map.set(results[i].id, i);
    }
    return map;
  });

  constructor() {
    effect(() => {
      if (this.searchState.isOpen()) {
        this.highlightedIndex.set(0);
        setTimeout(() => {
          this.searchInput()?.nativeElement.focus();
        }, 15);
      } else {
        this.queryControl.setValue('', {emitEvent: true});
        this.activeGroup.set('all');
        this.highlightedIndex.set(0);
      }
    });

    effect(() => {
      // Reset active highlight when query or filter changes
      this.flatResults();
      this.highlightedIndex.set(0);
    });
  }

  onDocumentKeydown(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();
    if ((event.metaKey || event.ctrlKey) && key === 'k') {
      event.preventDefault();
      this.searchState.toggle();
      return;
    }

    if (!this.searchState.isOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }

    const results = this.flatResults();
    if (results.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.highlightedIndex.update((i) => (i + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.highlightedIndex.update((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      const selected = results[this.highlightedIndex()];
      if (selected) {
        event.preventDefault();
        this.navigateTo(selected);
      }
    }
  }

  selectGroup(group: SearchGroupId): void {
    this.activeGroup.set(group);
  }

  clearQuery(): void {
    this.queryControl.setValue('');
    this.searchInput()?.nativeElement.focus();
  }

  setHighlighted(index: number): void {
    this.highlightedIndex.set(index);
  }

  getFlatIndex(id: string): number {
    return this.flatIndexMap().get(id) ?? -1;
  }

  navigateTo(entry: SearchEntry): void {
    this.close();
    this.router.navigate([entry.path], {
      queryParams: entry.queryParams ?? undefined,
    });
  }

  close(): void {
    this.searchState.close();
  }
}
