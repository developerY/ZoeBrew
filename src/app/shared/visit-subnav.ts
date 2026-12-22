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
      class="grid grid-cols-2 md:inline-flex md:flex-nowrap items-center gap-1 p-1 rounded-2xl md:rounded-full bg-surface-container border border-outline-variant"
    >
      <a
        routerLink="/visit-us/cafe"
        routerLinkActive
        #rlaCafe="routerLinkActive"
        [routerLinkActiveOptions]="{ exact: true }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 md:px-gutter-md py-2 rounded-xl md:rounded-full font-label text-label-sm md:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaCafe.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">storefront</mat-icon>
        <span>Café</span>
      </a>
      <a
        routerLink="/visit-us/walk-up"
        routerLinkActive
        #rlaWalkUp="routerLinkActive"
        [routerLinkActiveOptions]="{ exact: true }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 md:px-gutter-md py-2 rounded-xl md:rounded-full font-label text-label-sm md:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaWalkUp.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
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
        class="inline-flex items-center justify-center gap-gutter-xs px-3 md:px-gutter-md py-2 rounded-xl md:rounded-full font-label text-label-sm md:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaKiosk.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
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
        class="inline-flex items-center justify-center gap-gutter-xs px-3 md:px-gutter-md py-2 rounded-xl md:rounded-full font-label text-label-sm md:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaAutonomous.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">smart_toy</mat-icon>
        <span>Autonomous 24/7</span>
      </a>
    </nav>
  `,
})
export class VisitSubnav {}
