import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MENU_CATEGORY_NAV_ITEMS} from '../data/navigation-data';
import {MenuCategoryId} from '../data/zoebrew-data';

@Component({
  selector: 'app-menu-subnav',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Menu categories"
      class="w-full border-b border-outline-variant overflow-x-auto"
    >
      <div class="flex items-center flex-nowrap gap-gutter-lg min-w-max">
        @for (cat of categories; track cat.id) {
          @let isActive = activeCategory() === cat.id;
          <a
            [routerLink]="cat.path"
            [attr.aria-current]="isActive ? 'page' : null"
            class="inline-flex items-baseline gap-1.5 py-3 border-b-2 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            [class]="
              isActive
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline'
            "
          >
            <span>{{ cat.label }}</span>
            <span class="text-label-sm opacity-70 tabular-nums">{{ cat.count }}</span>
          </a>
        }
      </div>
    </nav>
  `,
})
export class MenuSubnav {
  readonly activeCategory = input<MenuCategoryId>('all');
  readonly categories = MENU_CATEGORY_NAV_ITEMS;
}
