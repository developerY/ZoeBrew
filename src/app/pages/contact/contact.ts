import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {Breadcrumbs} from '../../shared/breadcrumbs';
import {VisitSubnav} from '../../shared/visit-subnav';
import {BreadcrumbItem} from '../../data/navigation-data';

interface ContactResponse {
  ok: boolean;
  id: string;
  receivedAt: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, MatIconModule, Breadcrumbs, VisitSubnav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-enter">
      <section class="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-lg">
        <div class="mb-gutter-lg flex flex-col gap-3">
          <app-breadcrumbs [items]="breadcrumbs" />
          <app-visit-subnav />
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Left Column: Inquiry Context & Social Links -->
          <div class="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div class="flex flex-col gap-gutter-sm">
              <span class="font-label text-label-md text-secondary uppercase">Brewing Life · Connect</span>
              <h1 class="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Contact Us.
              </h1>
              <p class="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Whether you have a question about our beverages, a business inquiry, or a partnership
                opportunity, we would love to hear from you.
              </p>
            </div>

            <div class="flex flex-col gap-gutter-md">
              <div class="p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
                <span class="font-body text-title-sm text-primary">Customer Questions</span>
                <p class="font-body text-body-sm text-on-surface-variant">
                  Ask about menu launches, seasonal releases, or upcoming locations.
                </p>
              </div>
              <div class="p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
                <span class="font-body text-title-sm text-secondary">Business &amp; Partnerships</span>
                <p class="font-body text-body-sm text-on-surface-variant">
                  Collaborations, hospitality, packaged collections, and brand partnerships.
                </p>
              </div>
              <div class="p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs">
                <span class="font-body text-title-sm text-copper">Direct Email &amp; Social</span>
                <p class="font-body text-body-sm text-on-surface-variant">
                  Prefer email? Write directly to
                  <a
                    href="mailto:developer@ylabz.com"
                    class="text-primary underline underline-offset-2 hover:text-copper transition-colors"
                  >
                    developer&#64;ylabz.com
                  </a>
                  or follow ZoeBrew on Instagram, TikTok, and Pinterest.
                </p>
              </div>
            </div>
          </div>

          <!-- Right Column: Contact Form -->
          <div class="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm">
            @if (submittedMessage(); as confirmation) {
              <div class="flex flex-col items-start gap-gutter-lg py-gutter-md">
                <div class="w-12 h-12 rounded-full bg-sage-container text-on-sage-container flex items-center justify-center">
                  <mat-icon class="text-headline-sm" aria-hidden="true">check_circle</mat-icon>
                </div>
                <div class="flex flex-col gap-gutter-xs">
                  <h2 class="font-headline text-headline-md text-primary">Message Received</h2>
                  <p class="font-body text-body-md text-on-surface-variant max-w-prose">
                    {{ confirmation }}
                  </p>
                </div>
                <button
                  type="button"
                  (click)="resetForm()"
                  class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full border border-primary text-primary bg-surface hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
                >
                  <span class="font-label text-label-lg">Send Another Message</span>
                </button>
              </div>
            } @else {
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-gutter-lg" novalidate>
                <!-- Hidden anti-spam honeypot field -->
                <div class="sr-only" aria-hidden="true">
                  <label for="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    formControlName="website"
                    tabindex="-1"
                    autocomplete="off"
                  />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div class="flex flex-col gap-gutter-xs">
                    <label for="contact-name" class="font-label text-label-md text-on-surface">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      formControlName="name"
                      placeholder="Your full name"
                      autocomplete="name"
                      class="w-full rounded-lg border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    @if (showFieldError('name')) {
                      <span class="font-body text-body-sm text-error">Please enter your name.</span>
                    }
                  </div>
                  <div class="flex flex-col gap-gutter-xs">
                    <label for="contact-email" class="font-label text-label-md text-on-surface">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      formControlName="email"
                      placeholder="you@domain.com"
                      autocomplete="email"
                      class="w-full rounded-lg border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    @if (showFieldError('email')) {
                      <span class="font-body text-body-sm text-error">Please enter a valid email address.</span>
                    }
                  </div>
                </div>

                <div class="flex flex-col gap-gutter-xs">
                  <label for="contact-subject" class="font-label text-label-md text-on-surface">Subject</label>
                  <select
                    id="contact-subject"
                    formControlName="subject"
                    class="w-full rounded-lg border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="customer">Customer Question</option>
                    <option value="business">Business Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div class="flex flex-col gap-gutter-xs">
                  <label for="contact-message" class="font-label text-label-md text-on-surface">Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    formControlName="message"
                    placeholder="How can we help?"
                    class="w-full rounded-lg border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y"
                  ></textarea>
                  @if (showFieldError('message')) {
                    <span class="font-body text-body-sm text-error">Please include a brief message (at least 10 characters).</span>
                  }
                </div>

                @if (errorMessage(); as error) {
                  <div role="alert" class="p-gutter-md rounded-lg bg-error-container text-on-error-container flex items-center gap-gutter-sm">
                    <mat-icon class="text-title-md shrink-0" aria-hidden="true">error_outline</mat-icon>
                    <span class="font-body text-body-sm">{{ error }}</span>
                  </div>
                }

                <div class="flex items-center justify-end">
                  <button
                    type="submit"
                    [disabled]="submitting()"
                    class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-container disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 ease-out"
                  >
                    <mat-icon class="text-title-md" aria-hidden="true">send</mat-icon>
                    <span class="font-label text-label-lg">
                      {{ submitting() ? 'Sending...' : 'Send Message' }}
                    </span>
                  </button>
                </div>
              </form>
            }
          </div>
        </div>
      </section>
    </div>
  `,
})
export class Contact {
  readonly breadcrumbs: readonly BreadcrumbItem[] = [
    {label: 'Home', path: '/'},
    {label: 'Visit Us', path: '/visit-us/cafe'},
    {label: 'Contact'},
  ];
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly submittedMessage = signal<string | null>(null);
  readonly submittedOnce = signal(false);

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['customer', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    website: [''],
  });

  showFieldError(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.touched || this.submittedOnce());
  }

  onSubmit(): void {
    this.submittedOnce.set(true);
    this.errorMessage.set(null);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const payload = this.contactForm.getRawValue();

    this.http.post<ContactResponse>('/api/contact', payload).subscribe({
      next: (res) => {
        this.submitting.set(false);
        this.submittedMessage.set(
          res.message ||
            'Thank you for reaching out. Your inquiry has been received and our team will respond shortly.',
        );
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        const serverError =
          err.error && typeof err.error === 'object' && typeof err.error.error === 'string'
            ? err.error.error
            : null;
        this.errorMessage.set(
          serverError ?? 'We could not send your message right now. Please try again in a moment.',
        );
      },
    });
  }

  resetForm(): void {
    this.submittedMessage.set(null);
    this.errorMessage.set(null);
    this.submittedOnce.set(false);
    this.contactForm.reset({
      name: '',
      email: '',
      subject: 'customer',
      message: '',
      website: '',
    });
  }
}
