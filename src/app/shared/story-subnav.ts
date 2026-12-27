import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-story-subnav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Our Story sections"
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
        <a
          routerLink="/our-story/academy"
          routerLinkActive
          #rlaAcademy="routerLinkActive"
          [routerLinkActiveOptions]="{ paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaAcademy.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">school</mat-icon>
          <span>ZoeBrew Academy</span>
        </a>
        <a
          routerLink="/our-story/blog"
          routerLinkActive
          #rlaBlog="routerLinkActive"
          [routerLinkActiveOptions]="{ paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
          class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          [class]="
            rlaBlog.isActive
              ? 'border-primary text-primary font-semibold'
              : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
          "
        >
          <mat-icon class="text-body-md" aria-hidden="true">article</mat-icon>
          <span>Blog</span>
        </a>
      </div>
    </nav>
  `,
})
export class StorySubnav {}
