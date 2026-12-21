import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '100kb'}));

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const VALID_SUBJECTS = new Set(['customer', 'business', 'partnership', 'other']);
const SUBJECT_LABELS: Record<string, string> = {
  customer: 'Customer Question',
  business: 'Business Inquiry',
  partnership: 'Partnership Opportunity',
  other: 'General Inquiry',
};
const recentSubmissions: ContactSubmission[] = [];

app.post('/api/contact', (req, res) => {
  const body = req.body as Partial<Record<'name' | 'email' | 'subject' | 'message', unknown>>;
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subjectRaw = typeof body?.subject === 'string' ? body.subject.trim() : 'customer';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ok: false, error: 'Please provide your name.'});
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length > 180) {
    res.status(400).json({ok: false, error: 'Please provide a valid email address.'});
    return;
  }

  if (message.length < 10 || message.length > 2000) {
    res.status(400).json({ok: false, error: 'Please enter a message between 10 and 2000 characters.'});
    return;
  }

  const subject = VALID_SUBJECTS.has(subjectRaw) ? subjectRaw : 'other';
  const submission: ContactSubmission = {
    id: `zb_${Date.now().toString(36)}`,
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  recentSubmissions.push(submission);
  if (recentSubmissions.length > 100) {
    recentSubmissions.shift();
  }

  const subjectLabel = SUBJECT_LABELS[subject] ?? 'General Inquiry';
  res.status(201).json({
    ok: true,
    id: submission.id,
    receivedAt: submission.receivedAt,
    message: `Thank you, ${name}. Your ${subjectLabel.toLowerCase()} has been received and saved for our team.`,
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
