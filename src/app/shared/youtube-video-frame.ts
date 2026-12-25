import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {MatIconModule} from '@angular/material/icon';
import {
  buildYouTubeEmbedUrl,
  clampVolume,
  createYouTubeCommand,
  extractYouTubeVideoId,
  parseYouTubePlayerMessage,
  type YouTubePlayerCommandFunc,
} from './youtube-embed-utils';

@Component({
  selector: 'app-youtube-video-frame',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden flex flex-col"
    >
      @if (eyebrow() || heading() || caption()) {
        <div
          class="px-gutter-lg py-gutter-md md:px-gutter-xl md:py-gutter-lg border-b border-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-gutter-md"
        >
          <div class="flex flex-col gap-1 max-w-2xl">
            @if (eyebrow()) {
              <span class="font-label text-label-sm text-secondary uppercase tracking-wider">
                {{ eyebrow() }}
              </span>
            }
            @if (heading()) {
              <h3 class="font-headline text-headline-sm md:text-headline-md text-on-surface text-balance">
                {{ heading() }}
              </h3>
            }
            @if (caption()) {
              <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                {{ caption() }}
              </p>
            }
          </div>
          <span class="font-label text-label-sm text-on-surface-variant whitespace-nowrap shrink-0">
            HD Video · Play · Pause · Sound
          </span>
        </div>
      }

      <!-- 16:9 Framed Video Stage -->
      <div class="relative aspect-video w-full bg-black">
        @if (safeEmbedUrl(); as embedUrl) {
          <iframe
            #playerFrame
            class="h-full w-full border-0"
            [src]="embedUrl"
            [title]="title()"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            (load)="onIframeLoad()"
          ></iframe>
        } @else {
          <div class="h-full w-full flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center text-white/80">
            <mat-icon aria-hidden="true">videocam_off</mat-icon>
            <p class="font-body text-body-sm">Video preview is currently unavailable.</p>
          </div>
        }
      </div>

      <!-- Bespoke Frame Control Bar: Play, Pause, and Sound -->
      <div
        class="px-gutter-md py-gutter-sm bg-surface-container-low border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm"
        role="group"
        [attr.aria-label]="title() + ' playback controls'"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="play()"
            [attr.aria-pressed]="isPlaying()"
            class="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              isPlaying()
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary hover:text-primary'
            "
          >
            <mat-icon class="text-[18px] leading-none" aria-hidden="true">play_arrow</mat-icon>
            <span>Play</span>
          </button>

          <button
            type="button"
            (click)="pause()"
            [attr.aria-pressed]="!isPlaying()"
            class="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="
              !isPlaying()
                ? 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary hover:text-primary'
                : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary hover:text-primary'
            "
          >
            <mat-icon class="text-[18px] leading-none" aria-hidden="true">pause</mat-icon>
            <span>Pause</span>
          </button>
        </div>

        <div class="flex items-center gap-3">
          <button
            type="button"
            (click)="toggleMute()"
            [attr.aria-pressed]="isMuted()"
            [attr.aria-label]="isMuted() ? 'Unmute video sound' : 'Mute video sound'"
            class="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 bg-surface-container-lowest border border-outline-variant hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
            [class]="isMuted() ? 'text-on-surface-variant' : 'text-primary'"
          >
            <mat-icon class="text-[18px] leading-none" aria-hidden="true">
              {{ isMuted() || volume() === 0 ? 'volume_off' : 'volume_up' }}
            </mat-icon>
            <span>{{ isMuted() || volume() === 0 ? 'Sound Off' : 'Sound On' }}</span>
          </button>

          <label class="flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
            <span class="sr-only">Video volume</span>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              [value]="isMuted() ? 0 : volume()"
              (input)="onVolumeInput($event)"
              aria-label="Video volume"
              class="w-20 accent-primary cursor-pointer"
            />
            <span class="w-9 text-right tabular-nums">{{ isMuted() ? 0 : volume() }}%</span>
          </label>
        </div>
      </div>
    </div>
  `,
})
export class YoutubeVideoFrame {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly videoUrl = input.required<string>();
  readonly title = input<string>('ZoeBrew 24/7 Drive-Through Video');
  readonly eyebrow = input<string>('');
  readonly heading = input<string>('');
  readonly caption = input<string>('');

  private readonly playerFrame = viewChild<ElementRef<HTMLIFrameElement>>('playerFrame');

  readonly isPlaying = signal(false);
  readonly isMuted = signal(false);
  readonly volume = signal(100);

  readonly videoId = computed(() => extractYouTubeVideoId(this.videoUrl()));

  readonly safeEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const origin = isPlatformBrowser(this.platformId) ? window.location.origin : undefined;
    const url = buildYouTubeEmbedUrl(this.videoUrl(), origin);
    if (!url) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      const onMessage = (event: MessageEvent) => {
        if (
          event.origin !== 'https://www.youtube.com' &&
          event.origin !== 'https://www.youtube-nocookie.com'
        ) {
          return;
        }
        const iframeWin = this.playerFrame()?.nativeElement.contentWindow;
        if (iframeWin && event.source !== iframeWin) return;

        const parsed = parseYouTubePlayerMessage(event.data);
        if (!parsed) return;

        if (typeof parsed.playerState === 'number') {
          this.isPlaying.set(parsed.playerState === 1 || parsed.playerState === 3);
        }
        if (typeof parsed.muted === 'boolean') {
          this.isMuted.set(parsed.muted);
        }
        if (typeof parsed.volume === 'number') {
          this.volume.set(parsed.volume);
        }
      };

      window.addEventListener('message', onMessage);
      this.destroyRef.onDestroy(() => window.removeEventListener('message', onMessage));
    });
  }

  onIframeLoad(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const iframe = this.playerFrame()?.nativeElement;
    if (!iframe?.contentWindow) return;
    iframe.contentWindow.postMessage(JSON.stringify({event: 'listening'}), '*');
  }

  play(): void {
    this.isPlaying.set(true);
    this.sendCommand('playVideo');
    if (!this.isMuted()) {
      this.sendCommand('unMute');
      this.sendCommand('setVolume', [this.volume()]);
    }
  }

  pause(): void {
    this.isPlaying.set(false);
    this.sendCommand('pauseVideo');
  }

  toggleMute(): void {
    if (this.isMuted() || this.volume() === 0) {
      const nextVol = this.volume() === 0 ? 80 : this.volume();
      this.volume.set(nextVol);
      this.isMuted.set(false);
      this.sendCommand('unMute');
      this.sendCommand('setVolume', [nextVol]);
    } else {
      this.isMuted.set(true);
      this.sendCommand('mute');
    }
  }

  onVolumeInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    if (!target) return;
    const next = clampVolume(Number(target.value));
    this.volume.set(next);
    if (next === 0) {
      this.isMuted.set(true);
      this.sendCommand('mute');
    } else {
      this.isMuted.set(false);
      this.sendCommand('unMute');
      this.sendCommand('setVolume', [next]);
    }
  }

  private sendCommand(func: YouTubePlayerCommandFunc, args: readonly (string | number)[] = []): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const win = this.playerFrame()?.nativeElement.contentWindow;
    if (!win) return;
    win.postMessage(createYouTubeCommand(func, args), '*');
  }
}
