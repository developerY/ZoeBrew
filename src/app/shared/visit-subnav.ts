import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-visit-subnav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Visit ZoeBrew experiences"
      class="w-full border-b border-outline-variant overflow-x-auto"
    >
      <div class="flex items-center flex-nowrap gap-gutter-lg min-w-max">
        <a
          routerLink="/visit-us/cafe"
          routerLinkActive
          #rlaCafe="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaCafe.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">storefront</mat-icon>
          <span>Flagship Café</span>
        </a>
        <a
          routerLink="/visit-us/walk-up"
          routerLinkActive
          #rlaWalkUp="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaWalkUp.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">touch_app</mat-icon>
          <span>Walk-Up Kiosk</span>
        </a>
        <a
          routerLink="/visit-us/kiosk"
          routerLinkActive
          #rlaKiosk="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaKiosk.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">directions_car</mat-icon>
          <span>24/7 Drive-Through</span>
        </a>
        <a
          routerLink="/visit-us/autonomous-cafe"
          routerLinkActive
          #rlaAutonomous="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaAutonomous.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">smart_toy</mat-icon>
          <span>Autonomous 24/7 Café</span>
        </a>
        <a
          routerLink="/contact"
          routerLinkActive
          #rlaContact="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaContact.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">mail</mat-icon>
          <span>Contact</span>
        </a>
      </div>
    </nav>
  `,
})
export class VisitSubnav {}
