import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-signature-subnav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Signature Creations sections"
      class="inline-flex flex-nowrap items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant"
    >
      <a
        routerLink="/signature-creations"
        routerLinkActive
        #rlaShowcase="routerLinkActive"
        [routerLinkActiveOptions]="{ exact: true }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaShowcase.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">auto_awesome</mat-icon>
        <span>Signature Creations</span>
      </a>
      <a
        routerLink="/signature-creations/recipes"
        routerLinkActive
        #rlaRecipes="routerLinkActive"
        [routerLinkActiveOptions]="{ paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaRecipes.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">menu_book</mat-icon>
        <span>100 Signature Recipes</span>
      </a>
    </nav>
  `,
})
export class SignatureSubnav {}
