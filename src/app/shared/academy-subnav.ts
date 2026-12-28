import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {NavigationEnd, Router, RouterLink} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {filter, map, startWith} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';

interface AcademySubLink {
  readonly id: 'overview' | 'masterclasses' | 'sensory-lab' | 'glossary' | 'blog';
  readonly label: string;
  readonly path: string;
  readonly icon: string;
}

@Component({
  selector: 'app-academy-subnav',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Mixology sections"
      class="w-full border-b border-outline-variant overflow-x-auto"
    >
      <div class="flex items-center flex-nowrap gap-gutter-lg min-w-max">
        @for (link of links; track link.id) {
          @let isActive = activeId() === link.id;
          <a
            [routerLink]="link.path"
            [attr.aria-current]="isActive ? 'page' : null"
            class="inline-flex items-center gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            [class]="
              isActive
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
export class AcademySubnav {
  private readonly router = inject(Router);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    {initialValue: this.router.url},
  );

  readonly activeId = computed<AcademySubLink['id']>(() => {
    const url = this.currentUrl().split('?')[0].split('#')[0];
    if (url.startsWith('/our-story/blog') || url.startsWith('/blog')) {
      return 'blog';
    }
    if (url.startsWith('/our-story/academy/masterclasses')) {
      return 'masterclasses';
    }
    if (url.startsWith('/our-story/academy/sensory-lab')) {
      return 'sensory-lab';
    }
    if (url.startsWith('/our-story/academy/glossary')) {
      return 'glossary';
    }
    return 'overview';
  });

  readonly links: readonly AcademySubLink[] = [
    {
      id: 'overview',
      label: 'ZoeBrew Academy',
      path: '/our-story/academy',
      icon: 'school',
    },
    {
      id: 'masterclasses',
      label: '10 Masterclasses',
      path: '/our-story/academy/masterclasses/creative-coffee',
      icon: 'workspace_premium',
    },
    {
      id: 'sensory-lab',
      label: 'Sensory Lab & QC',
      path: '/our-story/academy/sensory-lab',
      icon: 'analytics',
    },
    {
      id: 'glossary',
      label: 'Glossary & Sources',
      path: '/our-story/academy/glossary',
      icon: 'library_books',
    },
    {
      id: 'blog',
      label: 'ZoeBrew Blog',
      path: '/our-story/blog',
      icon: 'article',
    },
  ];
}
