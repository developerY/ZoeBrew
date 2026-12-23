import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {
  SCORECARD_DIMENSIONS,
  evaluateSensoryScorecard,
} from '../data/academy-data';

@Component({
  selector: 'app-academy-scorecard',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <!-- Left Zone: Interactive 8-Dimension Rubric -->
      <div class="lg:col-span-8 rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div class="flex flex-col gap-1 flex-1 min-w-0">
            <label for="scorecard-drink-name" class="font-label text-label-sm text-primary uppercase">
              Beverage Prototype Under Review
            </label>
            <input
              id="scorecard-drink-name"
              type="text"
              [formControl]="drinkNameControl"
              placeholder="e.g., Golden Hour Vanilla Oat Latte · Batch v2"
              class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            />
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              (click)="loadSampleTasting()"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <mat-icon class="text-body-md text-primary" aria-hidden="true">science</mat-icon>
              <span>Load Sample</span>
            </button>
            <button
              type="button"
              (click)="resetScorecard()"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label text-label-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <mat-icon class="text-body-md" aria-hidden="true">refresh</mat-icon>
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div class="flex flex-col divide-y divide-outline-variant/60">
          @for (dim of dimensions; track dim.id) {
            @let currentScore = scores()[dim.id] ?? 0;
            <div class="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div class="flex flex-col gap-0.5 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="font-headline text-title-sm text-on-surface">{{ dim.label }}</span>
                  @if (currentScore > 0 && currentScore < 3) {
                    <span class="inline-flex items-center gap-1 font-label text-label-sm text-rose font-semibold">
                      <mat-icon class="text-body-sm" aria-hidden="true">warning</mat-icon>
                      <span>Investigate</span>
                    </span>
                  }
                </div>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  {{ dim.prompt }}
                </p>
              </div>

              <div
                class="flex items-center gap-1.5 shrink-0"
                role="group"
                [attr.aria-label]="'Score ' + dim.label + ' from 1 to 5'"
              >
                @for (val of scaleValues; track val) {
                  @let active = (scores()[dim.id] ?? 0) === val;
                  <button
                    type="button"
                    (click)="setScore(dim.id, val)"
                    [attr.aria-pressed]="active"
                    [attr.aria-label]="dim.label + ' score ' + val + ' of 5'"
                    class="w-10 h-10 rounded-full font-label text-label-md tabular-nums border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    [class.bg-primary]="active && val >= 3"
                    [class.text-on-primary]="active && val >= 3"
                    [class.border-primary]="active && val >= 3"
                    [class.bg-rose]="active && val < 3"
                    [class.text-on-rose]="active && val < 3"
                    [class.border-rose]="active && val < 3"
                    [class.bg-surface]="!active"
                    [class.text-on-surface-variant]="!active"
                    [class.border-outline-variant]="!active"
                    [class.hover:bg-surface-container-low]="!active"
                  >
                    {{ val }}
                  </button>
                }
              </div>
            </div>
          }
        </div>

        <div class="pt-gutter-md border-t border-outline-variant flex flex-col gap-1.5">
          <label for="scorecard-notes" class="font-label text-label-sm text-primary uppercase">
            One Strength &amp; One Specific Adjustment
          </label>
          <textarea
            id="scorecard-notes"
            rows="2"
            [formControl]="notesControl"
            placeholder="Record concrete sensory notes (e.g., Bright citrus aroma on first sip; trim syrup by 3 g to sharpen finish)."
            class="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary resize-y"
          ></textarea>
        </div>
      </div>

      <!-- Right Zone: Live Evaluation Readout -->
      <aside class="lg:col-span-4 rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-24">
        <div class="flex items-center justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
          <span class="font-label text-label-sm text-primary uppercase">Live Sensory Verdict</span>
          <span class="font-label text-label-sm text-on-surface-variant tabular-nums">
            {{ evaluation().ratedCount }} / {{ evaluation().totalDimensions }} rated
          </span>
        </div>

        <div class="flex items-baseline gap-2">
          <span class="font-headline text-display-md text-primary tabular-nums">
            {{ evaluation().ratedCount > 0 ? evaluation().averageScore.toFixed(1) : '—' }}
          </span>
          <span class="font-label text-label-md text-on-surface-variant tabular-nums">/ 5.0 average</span>
        </div>

        <!-- Dual-coded Verdict Status (Icon + Text Label) -->
        <div
          class="rounded-xl p-gutter-md border flex items-start gap-gutter-sm"
          [class.bg-rose-container]="evaluation().verdict === 'needs-investigation'"
          [class.text-on-rose-container]="evaluation().verdict === 'needs-investigation'"
          [class.border-rose/30]="evaluation().verdict === 'needs-investigation'"
          [class.bg-primary]="evaluation().verdict === 'world-class' || evaluation().verdict === 'house-standard'"
          [class.text-on-primary]="evaluation().verdict === 'world-class' || evaluation().verdict === 'house-standard'"
          [class.border-primary]="evaluation().verdict === 'world-class' || evaluation().verdict === 'house-standard'"
          [class.bg-surface-container-lowest]="evaluation().verdict === 'acceptable' || evaluation().verdict === 'incomplete'"
          [class.text-on-surface]="evaluation().verdict === 'acceptable' || evaluation().verdict === 'incomplete'"
          [class.border-outline-variant]="evaluation().verdict === 'acceptable' || evaluation().verdict === 'incomplete'"
        >
          <mat-icon class="text-title-md shrink-0 mt-0.5" aria-hidden="true">
            {{ verdictIcon() }}
          </mat-icon>
          <div class="flex flex-col gap-1">
            <span class="font-headline text-title-sm">{{ evaluation().verdictLabel }}</span>
            <p class="font-body text-body-sm leading-relaxed opacity-90 text-pretty">
              {{ evaluation().summary }}
            </p>
          </div>
        </div>

        @if (evaluation().flaggedDimensions.length > 0) {
          <div class="flex flex-col gap-2 pt-1">
            <span class="font-label text-label-sm text-rose uppercase">
              Flagged Below 3 — Adjust One Variable
            </span>
            <ul class="flex flex-col gap-1.5">
              @for (item of evaluation().flaggedDimensions; track item.id) {
                <li class="flex items-center justify-between font-body text-body-sm text-on-surface py-1 border-b border-outline-variant/60 last:border-b-0">
                  <span>{{ item.label }}</span>
                  <span class="font-label text-label-sm font-semibold text-rose tabular-nums">
                    {{ scores()[item.id] }} / 5
                  </span>
                </li>
              }
            </ul>
          </div>
        }

        <div class="pt-gutter-sm border-t border-outline-variant flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
          <p><strong class="text-on-surface">1–2:</strong> Needs investigation before service</p>
          <p><strong class="text-on-surface">3:</strong> Acceptable baseline</p>
          <p><strong class="text-on-surface">4:</strong> ZoeBrew house standard</p>
          <p><strong class="text-on-surface">5:</strong> World-class craft benchmark</p>
        </div>
      </aside>
    </div>
  `,
})
export class AcademyScorecard {
  readonly dimensions = SCORECARD_DIMENSIONS;
  readonly scaleValues = [1, 2, 3, 4, 5] as const;

  readonly drinkNameControl = new FormControl('Golden Hour Vanilla Oat Latte · v1', {
    nonNullable: true,
  });
  readonly notesControl = new FormControl('', {nonNullable: true});

  readonly scores = signal<Record<string, number>>({
    appearance: 5,
    aroma: 4,
    balance: 4,
    texture: 5,
    temperature: 4,
    finish: 4,
    repeatability: 4,
    serviceFit: 4,
  });

  readonly evaluation = computed(() => evaluateSensoryScorecard(this.scores()));

  readonly verdictIcon = computed(() => {
    switch (this.evaluation().verdict) {
      case 'needs-investigation':
        return 'warning';
      case 'world-class':
        return 'workspace_premium';
      case 'house-standard':
        return 'verified';
      case 'acceptable':
        return 'tune';
      default:
        return 'pending';
    }
  });

  setScore(dimensionId: string, value: number): void {
    this.scores.update((prev) => ({...prev, [dimensionId]: value}));
  }

  loadSampleTasting(): void {
    this.drinkNameControl.setValue('Hibiscus Paloma Zero · R&D Trial 3');
    this.notesControl.setValue(
      'Luminous ruby clarity and crisp grapefruit zest aroma; lower syrup by 4 g so bitter-citrus finish stays brisk.',
    );
    this.scores.set({
      appearance: 5,
      aroma: 5,
      balance: 2,
      texture: 4,
      temperature: 5,
      finish: 4,
      repeatability: 5,
      serviceFit: 4,
    });
  }

  resetScorecard(): void {
    this.drinkNameControl.setValue('');
    this.notesControl.setValue('');
    this.scores.set({});
  }
}
