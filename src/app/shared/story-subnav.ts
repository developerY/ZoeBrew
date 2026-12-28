import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {TECHNOLOGY_SUBNAV_LINKS} from '../data/technology-data';

@Component({
  selector: 'app-story-subnav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Our Story and Technology sections"
      class="w-full border-b border-outline-variant overflow-x-auto"
    >
      <div class="flex items-center flex-nowrap gap-gutter-lg min-w-max">
        <a
          routerLink="/our-story"
          routerLinkActive
          #rlaStory="routerLinkActive"
          [routerLinkActiveOptions]="{ exact: true }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaStory.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">auto_stories</mat-icon>
          <span>Our Story</span>
        </a>
        @for (link of technologyLinks; track link.path) {
          <a
            [routerLink]="link.path"
            routerLinkActive
            #rla="routerLinkActive"
            [routerLinkActiveOptions]="{ exact: link.exact === true }"
            class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              rla.isActive
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
            "
          >
            <mat-icon class="text-body-md" aria-hidden="true">{{ link.icon }}</mat-icon>
            <span>{{ link.label }}</span>
          </a>
        }
      </div>
    </nav>
  `,
})
export class StorySubnav {
  readonly technologyLinks = TECHNOLOGY_SUBNAV_LINKS;
}
