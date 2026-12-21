import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-editorial-image',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full h-full',
  },
  template: `
    @if (!hasError()) {
      <img
        [src]="src()"
        [alt]="alt()"
        referrerpolicy="no-referrer"
        [loading]="loading()"
        (error)="onError()"
        class="block w-full h-full object-cover"
        [class]="imgClass()"
      />
    } @else {
      <div
        role="img"
        [attr.aria-label]="alt()"
        class="w-full h-full flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center bg-gradient-to-br from-surface-container-low via-surface-container to-surface-variant text-primary/75"
      >
        <mat-icon class="text-display-md" aria-hidden="true">local_cafe</mat-icon>
        <span class="font-label text-label-sm text-on-surface-variant max-w-[18ch]">{{ alt() }}</span>
      </div>
    }
  `,
})
export class EditorialImage {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
  readonly imgClass = input<string>('');
  readonly loading = input<'eager' | 'lazy'>('lazy');

  readonly hasError = signal(false);

  onError(): void {
    this.hasError.set(true);
  }
}
