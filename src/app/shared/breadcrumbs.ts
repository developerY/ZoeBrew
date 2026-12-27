import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {BreadcrumbItem} from '../data/navigation-data';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb" class="w-full overflow-x-auto">
      <ol class="flex items-center flex-nowrap gap-2 font-label text-label-sm text-on-surface-variant whitespace-nowrap py-1">
        @for (item of items(); track item.label + $index; let last = $last) {
          <li class="inline-flex items-center gap-2 min-w-0">
            @if (!last && item.path) {
              <a
                [routerLink]="item.path"
                [queryParams]="item.queryParams ?? null"
                class="hover:text-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
              >
                {{ item.label }}
              </a>
              <span aria-hidden="true" class="text-outline select-none">/</span>
            } @else {
              <span
                aria-current="page"
                class="text-on-surface font-medium truncate max-w-[260px] sm:max-w-[420px]"
              >
                {{ item.label }}
              </span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumbs {
  readonly items = input.required<readonly BreadcrumbItem[]>();
}
