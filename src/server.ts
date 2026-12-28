import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import {
  ValidatedContactSubmission,
  validateContactPayload,
} from './contact-email';
import {
  ValidatedNewsletterSubscription,
  validateNewsletterPayload,
} from './newsletter';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '100kb'}));

const recentSubmissions: ValidatedContactSubmission[] = [];
const previewNewsletterSubscribers = new Map<string, ValidatedNewsletterSubscription>();

app.post('/api/contact', (req, res) => {
  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    res.status(validation.status).json({ok: false, error: validation.error});
    return;
  }

  const {submission} = validation;

  if (submission.isHoneypot) {
    res.status(201).json({
      ok: true,
      id: submission.id,
      receivedAt: submission.receivedAt,
      message: 'Thank you for reaching out. Your message has been received.',
    });
    return;
  }

  recentSubmissions.push(submission);
  if (recentSubmissions.length > 100) {
    recentSubmissions.shift();
  }

  res.status(201).json({
    ok: true,
    id: submission.id,
    receivedAt: submission.receivedAt,
    message: `Thank you, ${submission.name}. Your ${submission.subjectLabel.toLowerCase()} has been received in preview mode (live email delivery runs via Cloudflare Email Service when deployed).`,
  });
});

app.post('/api/newsletter', (req, res) => {
  const validation = validateNewsletterPayload(req.body);
  if (!validation.ok) {
    res.status(validation.status).json({ok: false, error: validation.error});
    return;
  }

  const {subscription} = validation;

  if (subscription.isHoneypot) {
    res.status(201).json({
      ok: true,
      id: subscription.id,
      alreadySubscribed: false,
      sourcePath: subscription.sourcePath,
      subscribedAt: subscription.subscribedAt,
      message: 'Welcome to The Brew! You are on the list for seasonal releases and house updates.',
    });
    return;
  }

  const existing = previewNewsletterSubscribers.get(subscription.email);
  if (existing) {
    res.status(200).json({
      ok: true,
      id: existing.id,
      alreadySubscribed: true,
      sourcePath: existing.sourcePath,
      subscribedAt: existing.subscribedAt,
      message: "You're already part of The Brew! We'll keep you posted on seasonal pours and launches.",
    });
    return;
  }

  previewNewsletterSubscribers.set(subscription.email, subscription);
  if (previewNewsletterSubscribers.size > 500) {
    const oldestKey = previewNewsletterSubscribers.keys().next().value;
    if (oldestKey) {
      previewNewsletterSubscribers.delete(oldestKey);
    }
  }

  res.status(201).json({
    ok: true,
    id: subscription.id,
    alreadySubscribed: false,
    alertSent: false,
    sourcePath: subscription.sourcePath,
    subscribedAt: subscription.subscribedAt,
    message: 'Welcome to The Brew! Watch your inbox for seasonal releases, house recipes, and café launches.',
  });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
