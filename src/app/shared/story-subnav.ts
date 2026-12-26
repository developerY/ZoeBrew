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
      class="inline-flex flex-nowrap items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant"
    >
      <a
        routerLink="/our-story"
        routerLinkActive
        #rlaStory="routerLinkActive"
        [routerLinkActiveOptions]="{ exact: true }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaStory.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">auto_stories</mat-icon>
        <span>Our Story</span>
      </a>
      <a
        routerLink="/our-story/academy"
        routerLinkActive
        #rlaAcademy="routerLinkActive"
        [routerLinkActiveOptions]="{ paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }"
        class="inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaAcademy.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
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
        class="inline-flex items-center justify-center gap-gutter-xs px-3 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
        [class]="
          rlaBlog.isActive
            ? 'bg-primary text-on-primary shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface'
        "
      >
        <mat-icon class="text-body-md" aria-hidden="true">article</mat-icon>
        <span>Blog</span>
      </a>
    </nav>
  `,
})
export class StorySubnav {}
