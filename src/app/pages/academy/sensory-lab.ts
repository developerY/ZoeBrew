import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {AcademySubnav} from '../../shared/academy-subnav';
import {AcademyScorecard} from '../../shared/academy-scorecard';
import {EditorialImage} from '../../shared/editorial-image';
import {BreadcrumbItem} from '../../data/navigation-data';
import {
  DEVELOPMENT_STAGES,
  KIOSK_REQUIREMENTS,
  KIOSK_TRANSLATION_ROWS,
  MASTER_PRINCIPLES,
  MASTERY_LEVELS,
  QC_CHECKLIST_GROUPS,
  RECIPE_CARD_STANDARD,
  THIRTY_DAY_PROGRAMME,
  TROUBLESHOOTING_STEPS,
  getChecklistProgress,
  toggleChecklistItem,
} from '../../data/academy-data';

@Component({
  selector: 'app-academy-sensory-lab',
  imports: [RouterLink, MatIconModule, Breadcrumbs, AcademySubnav, AcademyScorecard, EditorialImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <!-- Page Hero, Breadcrumbs & Academy Subnav -->
      <section class="bg-surface border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-md">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-academy-subnav />

          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pt-gutter-xs">
            <div class="flex flex-col gap-gutter-xs max-w-2xl">
              <span class="font-label text-label-md text-secondary uppercase">
                ZoeBrew Academy · Part III · Professional Mastery &amp; Operations
              </span>
              <h1 class="font-display text-display-md md:text-display-lg text-primary text-balance">
                Sensory Lab &amp; Quality Control.
              </h1>
              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant leading-relaxed text-pretty">
                Turn personal craft into repeatable house excellence across café bars and automated
                kiosks with our live 8-dimension sensory scorecard, 8-stage R&amp;D pipeline, 30-day
                mastery plan, and interactive daily shift QC checklist.
              </p>
            </div>
          </div>

          <!-- In-Page Section Jump Bar -->
          <nav
            aria-label="Sensory Lab sections"
            class="flex flex-wrap items-center gap-x-gutter-lg gap-y-2 pt-gutter-sm border-t border-outline-variant"
          >
            <span class="font-label text-label-sm text-on-surface-variant uppercase">Jump to</span>
            <a href="#scorecard" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
              Interactive Scorecard
            </a>
            <a href="#troubleshooting-rd" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
              Troubleshooting &amp; R&amp;D
            </a>
            <a href="#progression" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
              30-Day Mastery
            </a>
            <a href="#kiosk-translation" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
              Kiosk Translation
            </a>
            <a href="#daily-qc" class="font-label text-label-md text-on-surface hover:text-primary transition-colors">
              Daily QC Checklist
            </a>
          </nav>
        </div>
      </section>

      <!-- 1. Interactive Sensory Scorecard -->
      <section id="scorecard" class="max-w-7xl mx-auto px-page-margin py-section-sm border-b border-outline-variant scroll-mt-24">
        <app-academy-scorecard />
      </section>

      <!-- 2. Troubleshooting & 8-Stage R&D Method -->
      <section id="troubleshooting-rd" class="bg-surface-container-low border-b border-outline-variant scroll-mt-24">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div class="flex flex-col gap-gutter-md">
            <span class="font-label text-label-sm text-copper uppercase">Diagnostic Protocol</span>
            <h2 class="font-headline text-headline-md text-primary">
              The 7-Step Universal Troubleshooting Sequence
            </h2>
            <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              @for (step of troubleshootingSteps; track step.title; let idx = $index) {
                <li class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                  <span class="font-headline text-title-md text-primary tabular-nums">0{{ idx + 1 }}</span>
                  <span class="font-headline text-title-sm text-on-surface">{{ step.title }}</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                    {{ step.detail }}
                  </p>
                </li>
              }
            </ol>
          </div>

          <div class="flex flex-col gap-gutter-md">
            <h2 class="font-headline text-headline-sm text-on-surface">
              8-Stage Beverage Development Method
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              @for (stage of developmentStages; track stage.stageNumber) {
                <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                  <span class="font-label text-label-sm text-copper uppercase tabular-nums">
                    Stage {{ stage.stageNumber }}
                  </span>
                  <span class="font-headline text-title-sm text-on-surface">{{ stage.title }}</span>
                  <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                    {{ stage.description }}
                  </p>
                </div>
              }
            </div>
          </div>

          <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div class="flex items-center gap-gutter-sm">
              <mat-icon class="text-title-md text-primary" aria-hidden="true">fact_check</mat-icon>
              <h3 class="font-headline text-title-lg text-on-surface">
                The ZoeBrew Production Recipe Card Standard
              </h3>
            </div>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-2.5">
              @for (spec of recipeCardStandard; track $index) {
                <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
                  <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                    check_circle_outline
                  </mat-icon>
                  <span>{{ spec }}</span>
                </li>
              }
            </ul>
          </div>
        </div>
      </section>

      <!-- 3. 5 Mastery Levels & 30-Day Skills Programme -->
      <section id="progression" class="max-w-7xl mx-auto px-page-margin py-section-sm border-b border-outline-variant flex flex-col gap-gutter-xl scroll-mt-24">
        <div class="flex flex-col gap-1 max-w-2xl">
          <span class="font-label text-label-sm text-secondary uppercase">Competency Roadmap</span>
          <h2 class="font-headline text-headline-md text-primary">
            5 Mastery Levels &amp; 30-Day Skills Programme
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
          @for (lvl of masteryLevels; track lvl.level) {
            <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-copper uppercase">{{ lvl.level }}</span>
              <h3 class="font-headline text-title-md text-primary">{{ lvl.title }}</h3>
              <p class="font-body text-body-sm text-on-surface-variant leading-relaxed text-pretty">
                {{ lvl.description }}
              </p>
            </div>
          }
        </div>

        <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
          <div class="px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="font-headline text-title-lg text-on-surface">30-Day Skills Programme</h3>
              <p class="font-body text-body-sm text-on-surface-variant">
                Internal ZoeBrew competency roadmap from Day 1 hygiene calibration to multi-station mastery.
              </p>
            </div>
            <span class="font-label text-label-sm text-primary tabular-nums shrink-0">10 Training Blocks</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                  <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Period</th>
                  <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Curriculum Focus</th>
                  <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Practical Pass Outcome</th>
                </tr>
              </thead>
              <tbody>
                @for (block of thirtyDayProgramme; track block.period) {
                  <tr class="border-b border-outline-variant/60 last:border-b-0">
                    <td class="px-gutter-lg py-3 font-label text-label-md text-primary font-semibold whitespace-nowrap tabular-nums">
                      {{ block.period }}
                    </td>
                    <td class="px-gutter-lg py-3 font-body text-body-sm font-medium text-on-surface">
                      {{ block.focus }}
                    </td>
                    <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface-variant">
                      {{ block.outcome }}
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 4. Automated Kiosk Translation Matrix -->
      <section id="kiosk-translation" class="bg-surface-container-low border-b border-outline-variant scroll-mt-24">
        <div class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div class="lg:col-span-5 flex flex-col gap-gutter-md">
              <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/60">
                <app-editorial-image
                  src="/src/assets/images/kiosk_automation_interior_1797968746757.jpg"
                  alt="Precision beverage craft translated into automated ZoeBrew kiosk parameters"
                />
              </div>
              <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 class="font-headline text-title-md text-on-surface">Kiosk-Specific Governance</h3>
                <ul class="flex flex-col gap-2">
                  @for (req of kioskRequirements; track $index) {
                    <li class="flex items-start gap-2 font-body text-body-sm text-on-surface-variant leading-relaxed">
                      <mat-icon class="text-body-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                        precision_manufacturing
                      </mat-icon>
                      <span>{{ req }}</span>
                    </li>
                  }
                </ul>
                <a
                  routerLink="/visit-us/autonomous-cafe"
                  class="inline-flex items-center gap-1.5 pt-2 font-label text-label-sm text-primary hover:underline w-fit"
                >
                  <span>Explore the Autonomous 24/7 Café Architecture</span>
                  <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                </a>
              </div>
            </div>

            <div class="lg:col-span-7 rounded-2xl bg-surface-container-lowest border border-outline-variant overflow-hidden">
              <div class="px-gutter-lg py-gutter-md border-b border-outline-variant">
                <h2 class="font-headline text-title-lg text-on-surface">
                  Human Craft Skill → Automated Kiosk Parameter
                </h2>
                <p class="font-body text-body-sm text-on-surface-variant">
                  Machines repeat a flawed recipe with 100% precision—scheduled human sensory audits remain mandatory.
                </p>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-surface-container-low/70 border-b border-outline-variant">
                      <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Human Craft Skill</th>
                      <th class="px-gutter-lg py-3 font-label text-label-sm text-on-surface uppercase">Automated Kiosk Equivalent</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of kioskRows; track row.humanSkill) {
                      <tr class="border-b border-outline-variant/60 last:border-b-0">
                        <td class="px-gutter-lg py-3 font-body text-body-sm font-semibold text-on-surface">
                          {{ row.humanSkill }}
                        </td>
                        <td class="px-gutter-lg py-3 font-body text-body-sm text-on-surface-variant">
                          {{ row.kioskEquivalent }}
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Interactive Daily QC Checklist & 10 Master Principles -->
      <section id="daily-qc" class="max-w-7xl mx-auto px-page-margin py-section-sm flex flex-col gap-gutter-xl scroll-mt-24">
        <div class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div class="flex flex-col gap-1.5 flex-1">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-headline text-title-lg text-on-surface">
                Interactive Daily Quality-Control Checklist
              </h2>
              <span class="font-label text-label-md text-primary font-semibold tabular-nums">
                {{ checklistProgress().completed }} / {{ checklistProgress().total }} checks ({{ checklistProgress().percent }}%)
              </span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
              <div
                class="h-full bg-primary transition-all duration-200"
                [style.width.%]="checklistProgress().percent"
              ></div>
            </div>
          </div>
          <button
            type="button"
            (click)="resetChecklist()"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-primary font-label text-label-sm shrink-0 transition-colors"
          >
            <mat-icon class="text-body-md" aria-hidden="true">refresh</mat-icon>
            <span>Reset Checks</span>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          @for (group of qcGroups; track group.id) {
            <div class="rounded-2xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div class="flex items-center gap-2 pb-gutter-sm border-b border-outline-variant">
                <mat-icon class="text-title-md text-primary" aria-hidden="true">{{ group.icon }}</mat-icon>
                <h3 class="font-headline text-title-md text-on-surface">{{ group.title }}</h3>
              </div>

              <div class="flex flex-col gap-2">
                @for (item of group.items; track item.id) {
                  @let isChecked = checkedQcIds().has(item.id);
                  <button
                    type="button"
                    role="checkbox"
                    [attr.aria-checked]="isChecked"
                    (click)="toggleQc(item.id)"
                    class="w-full text-left p-2.5 rounded-xl border flex items-start gap-2.5 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    [class.bg-surface-container-low]="isChecked"
                    [class.border-primary/40]="isChecked"
                    [class.bg-surface]="!isChecked"
                    [class.border-outline-variant/60]="!isChecked"
                    [class.hover:bg-surface-container-low/60]="!isChecked"
                  >
                    <mat-icon
                      class="text-title-sm shrink-0 mt-0.5"
                      [class.text-primary]="isChecked"
                      [class.text-outline]="!isChecked"
                      aria-hidden="true"
                    >
                      {{ isChecked ? 'check_box' : 'check_box_outline_blank' }}
                    </mat-icon>
                    <span
                      class="font-body text-body-sm leading-snug text-pretty"
                      [class.line-through]="isChecked"
                      [class.text-on-surface-variant]="isChecked"
                      [class.text-on-surface]="!isChecked"
                    >
                      {{ item.text }}
                    </span>
                  </button>
                }
              </div>
            </div>
          }
        </div>

        <div class="flex flex-col gap-gutter-md pt-gutter-sm">
          <h3 class="font-headline text-title-lg text-on-surface">The 10 ZoeBrew Master Principles</h3>
          <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            @for (principle of masterPrinciples; track principle.title; let idx = $index) {
              <li class="rounded-2xl bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-1">
                <span class="font-label text-label-sm text-copper tabular-nums">
                  {{ idx + 1 < 10 ? '0' + (idx + 1) : idx + 1 }}
                </span>
                <span class="font-headline text-title-sm text-on-surface">{{ principle.title }}</span>
                <p class="font-body text-body-sm text-on-surface-variant leading-snug text-pretty">
                  {{ principle.detail }}
                </p>
              </li>
            }
          </ol>
        </div>
      </section>
    </div>
  `,
})
export class AcademySensoryLab {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Our Story', path: '/our-story'},
    {label: 'ZoeBrew Academy', path: '/our-story/academy'},
    {label: 'Sensory Lab & QC'},
  ];

  readonly troubleshootingSteps = TROUBLESHOOTING_STEPS;
  readonly developmentStages = DEVELOPMENT_STAGES;
  readonly recipeCardStandard = RECIPE_CARD_STANDARD;
  readonly masteryLevels = MASTERY_LEVELS;
  readonly thirtyDayProgramme = THIRTY_DAY_PROGRAMME;
  readonly kioskRows = KIOSK_TRANSLATION_ROWS;
  readonly kioskRequirements = KIOSK_REQUIREMENTS;
  readonly qcGroups = QC_CHECKLIST_GROUPS;
  readonly masterPrinciples = MASTER_PRINCIPLES;

  readonly checkedQcIds = signal<Set<string>>(new Set());
  readonly checklistProgress = computed(() => getChecklistProgress(this.checkedQcIds()));

  toggleQc(itemId: string): void {
    this.checkedQcIds.update((prev) => toggleChecklistItem(prev, itemId));
  }

  resetChecklist(): void {
    this.checkedQcIds.set(new Set());
  }
}
