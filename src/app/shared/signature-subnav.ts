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
      class="w-full border-b border-outline-variant overflow-x-auto"
    >
      <div class="flex items-center flex-nowrap gap-gutter-lg min-w-max">
        <a
          routerLink="/signature-creations"
          routerLinkActive
          #rlaShowcase="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaShowcase.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">auto_awesome</mat-icon>
          <span>Signature Creations</span>
        </a>
        <a
          routerLink="/signature-creations/recipes"
          routerLinkActive
          #rlaRecipes="routerLinkActive"
          [routerLinkActiveOptions]="{ paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaRecipes.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">menu_book</mat-icon>
          <span>100 Signature Recipes</span>
        </a>
      </div>
    </nav>
  `,
})
export class SignatureSubnav {}
