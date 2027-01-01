import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {FOOTER_SITEMAP_COLUMNS} from '../data/navigation-data';
import {GlobalSearchState} from './global-search-state';

interface NewsletterResponse {
  ok: boolean;
  id: string;
  alreadySubscribed: boolean;
  sourcePath: string;
  subscribedAt: string;
  message: string;
}

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-surface-container-high border-t border-outline-variant" data-testid="site-footer-sitemap">
      <div class="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
          <!-- Brand Identity, Global Search & Join The Brew Column -->
          <div class="lg:col-span-4 flex flex-col gap-gutter-md">
            <a
              routerLink="/"
              aria-label="ZoeBrew — Brewing Life. Home"
              class="inline-flex items-center w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md"
            >
              <img
                src="/assets/zoebrew-logo.png"
                alt="ZoeBrew — Brewing Life."
                width="316"
                height="180"
                referrerpolicy="no-referrer"
                class="h-16 sm:h-20 w-auto object-contain"
              />
            </a>
            <p class="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              Brewing Life. A modern, 100% non-alcoholic beverage house uniting architectural beauty,
              steeped botanicals, specialty coffee, ceremonial matcha, and precision craft.
            </p>
            <button
              type="button"
              (click)="openSearch()"
              class="inline-flex items-center justify-between gap-gutter-md w-full max-w-sm px-gutter-md py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors"
            >
              <span class="inline-flex items-center gap-2">
                <mat-icon class="text-title-sm" aria-hidden="true">search</mat-icon>
                <span class="font-body text-body-sm">Search the entire site...</span>
              </span>
              <kbd class="px-1.5 py-0.5 rounded border border-outline-variant bg-surface font-label text-[11px]">
                ⌘K
              </kbd>
            </button>

            <!-- Join The Brew Newsletter Signup -->
            <div
              class="pt-gutter-md mt-1 border-t border-outline-variant/80 flex flex-col gap-2.5 max-w-sm"
              data-testid="footer-newsletter"
            >
              <div class="flex flex-col gap-0.5">
                <span class="font-label text-label-sm font-semibold text-primary uppercase tracking-wider">
                  Join The Brew
                </span>
                <p class="font-body text-body-sm text-on-surface-variant text-pretty">
                  Seasonal pours, house recipes, and flagship café openings—never spam.
                </p>
              </div>

              @if (newsletterStatus(); as status) {
                <div
                  role="status"
                  data-testid="newsletter-confirmation"
                  class="rounded-xl border border-outline-variant bg-surface-container-lowest p-3.5 flex flex-col gap-2"
                >
                  <div class="flex items-start gap-2.5">
                    <mat-icon class="text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">
                      {{ status.alreadySubscribed ? 'verified' : 'check_circle' }}
                    </mat-icon>
                    <p class="font-body text-body-sm text-on-surface leading-snug">
                      {{ status.message }}
                    </p>
                  </div>
                  <button
                    type="button"
                    (click)="resetNewsletter()"
                    class="self-start font-label text-label-sm text-primary hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                  >
                    Use a different email
                  </button>
                </div>
              } @else {
                <form
                  [formGroup]="newsletterForm"
                  (ngSubmit)="onSubscribe()"
                  class="flex flex-col gap-2"
                  novalidate
                >
                  <!-- Hidden anti-spam honeypot -->
                  <div class="sr-only" aria-hidden="true">
                    <label for="footer-newsletter-website">Website</label>
                    <input
                      id="footer-newsletter-website"
                      type="text"
                      formControlName="website"
                      tabindex="-1"
                      autocomplete="off"
                    />
                  </div>

                  <div class="flex items-stretch gap-2">
                    <label for="footer-newsletter-email" class="sr-only">
                      Email address for Join The Brew newsletter
                    </label>
                    <input
                      id="footer-newsletter-email"
                      data-testid="newsletter-email-input"
                      type="email"
                      formControlName="email"
                      placeholder="you@domain.com"
                      autocomplete="email"
                      class="flex-1 min-w-0 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/75 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <button
                      type="submit"
                      data-testid="newsletter-submit-btn"
                      [disabled]="submitting()"
                      class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container disabled:opacity-60 font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
                    >
                      <span>{{ submitting() ? 'Joining...' : 'Join' }}</span>
                      <mat-icon class="text-body-md" aria-hidden="true">arrow_forward</mat-icon>
                    </button>
                  </div>

                  @if (showEmailError()) {
                    <span role="alert" data-testid="newsletter-error" class="font-body text-label-sm text-error">
                      Please enter a valid email address.
                    </span>
                  } @else if (errorMessage(); as error) {
                    <span role="alert" data-testid="newsletter-error" class="font-body text-label-sm text-error">
                      {{ error }}
                    </span>
                  }
                </form>
              }
            </div>
          </div>

          <!-- Complete 5-Column Architectural Sitemap -->
          <nav
            aria-label="Footer sitemap"
            class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-x-gutter-md gap-y-gutter-lg"
          >
            @for (col of sitemapColumns; track col.heading) {
              <div class="flex flex-col gap-gutter-sm">
                <span class="font-label text-label-sm font-semibold text-primary uppercase tracking-wider">
                  {{ col.heading }}
                </span>
                <ul class="flex flex-col gap-2">
                  @for (link of col.links; track link.label) {
                    <li>
                      <a
                        [routerLink]="link.path"
                        [queryParams]="link.queryParams ?? null"
                        class="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                      >
                        {{ link.label }}
                      </a>
                    </li>
                  }
                </ul>
              </div>
            }
          </nav>
        </div>

        <div class="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span class="font-label text-label-sm text-on-surface-variant">
              © 2027 ZoeBrew.com · Brewing Life.
            </span>
            <a
              routerLink="/contact"
              data-testid="footer-contact-link"
              class="inline-flex items-center gap-1 font-label text-label-sm font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
            >
              <mat-icon class="text-body-sm" aria-hidden="true">mail</mat-icon>
              <span>Contact Us</span>
            </a>
          </div>
          <span class="font-label text-label-sm text-on-surface-variant">
            100% Non-Alcoholic Modern Beverage House · Café · Walk-Up · 24/7 Drive-Through · Autonomous
          </span>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  private readonly searchState = inject(GlobalSearchState);
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly sitemapColumns = FOOTER_SITEMAP_COLUMNS;

  readonly submitting = signal(false);
  readonly submittedOnce = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly newsletterStatus = signal<{message: string; alreadySubscribed: boolean} | null>(null);

  readonly newsletterForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    website: [''],
  });

  openSearch(): void {
    this.searchState.open();
  }

  showEmailError(): boolean {
    const control = this.newsletterForm.controls.email;
    return control.invalid && (control.touched || this.submittedOnce());
  }

  onSubscribe(): void {
    this.submittedOnce.set(true);
    this.errorMessage.set(null);

    if (this.newsletterForm.invalid) {
      this.newsletterForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const {email, website} = this.newsletterForm.getRawValue();
    const sourcePath = (this.router.url || '/').split('#')[0] || '/';

    this.http
      .post<NewsletterResponse>('/api/newsletter', {
        email: email.trim(),
        sourcePath,
        website,
      })
      .subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.newsletterStatus.set({
            message:
              res.message ||
              'Welcome to The Brew! Watch your inbox for seasonal releases and house updates.',
            alreadySubscribed: Boolean(res.alreadySubscribed),
          });
        },
        error: (err: HttpErrorResponse) => {
          this.submitting.set(false);
          const serverError =
            err.error && typeof err.error === 'object' && typeof err.error.error === 'string'
              ? err.error.error
              : null;
          this.errorMessage.set(
            serverError ?? 'We could not subscribe you right now. Please try again in a moment.',
          );
        },
      });
  }

  resetNewsletter(): void {
    this.newsletterStatus.set(null);
    this.errorMessage.set(null);
    this.submittedOnce.set(false);
    this.newsletterForm.reset({email: '', website: ''});
  }
}
