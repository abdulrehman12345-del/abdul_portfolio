import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { Resend } from 'resend';
import { contactFormSchema } from './src/lib/contact-validation.ts';
import { CONTACT_DETAILS } from './src/data/social-links.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DUPLICATE_WINDOW_MS = 60_000;
const MAX_TRACKED_SUBMISSIONS = 500;

interface SubmissionEntry {
  timestamp: number;
}

export interface CleanContactInquiry {
  fullName: string;
  companyName: string;
  email: string;
  whatsapp: string;
  serviceInterest: string;
  estimatedBudget: string;
  projectTimeline: string;
  message: string;
}

export interface ContactServerOptions {
  sendEmail?: (inquiry: CleanContactInquiry) => Promise<{ id: string }>;
  whatsappNumber?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatWhatsAppUrl(clean: CleanContactInquiry, targetNumber: string): string {
  const lines = [
    'Hello Abdul,',
    `Name: ${clean.fullName}`,
    clean.companyName ? `Company: ${clean.companyName}` : '',
    clean.email ? `Email: ${clean.email}` : '',
    clean.whatsapp ? `WhatsApp: ${clean.whatsapp}` : '',
    clean.serviceInterest ? `Service: ${clean.serviceInterest}` : '',
    clean.estimatedBudget ? `Estimated Budget: ${clean.estimatedBudget}` : '',
    clean.projectTimeline ? `Timeline: ${clean.projectTimeline}` : '',
    `Project: ${clean.message}`,
  ].filter(Boolean);

  const digits = targetNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function pruneExpiredEntries(store: Map<string, SubmissionEntry>, now: number) {
  for (const [key, value] of store.entries()) {
    if (now - value.timestamp > DUPLICATE_WINDOW_MS) {
      store.delete(key);
    }
  }
  while (store.size > MAX_TRACKED_SUBMISSIONS) {
    const oldestKey = store.keys().next().value;
    if (!oldestKey) break;
    store.delete(oldestKey);
  }
}

async function defaultResendEmailSender(inquiry: CleanContactInquiry): Promise<{ id: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  if (!apiKey || !recipient) {
    const err = new Error(
      'Direct email delivery requires RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL to be configured in environment variables.',
    ) as Error & { code?: string };
    err.code = 'EMAIL_NOT_CONFIGURED';
    throw err;
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Inquiry <onboarding@resend.dev>';
  const resend = new Resend(apiKey);

  const subject = inquiry.serviceInterest
    ? `New Portfolio Inquiry: ${inquiry.serviceInterest} — ${inquiry.fullName}`
    : `New Portfolio Inquiry from ${inquiry.fullName}`;

  const textLines = [
    `Full Name: ${inquiry.fullName}`,
    inquiry.companyName ? `Company: ${inquiry.companyName}` : '',
    inquiry.email ? `Email: ${inquiry.email}` : 'Email: Not provided',
    inquiry.whatsapp ? `WhatsApp: ${inquiry.whatsapp}` : '',
    inquiry.serviceInterest ? `Service: ${inquiry.serviceInterest}` : '',
    inquiry.estimatedBudget ? `Estimated Budget: ${inquiry.estimatedBudget}` : '',
    inquiry.projectTimeline ? `Timeline: ${inquiry.projectTimeline}` : '',
    '',
    'Project Description:',
    inquiry.message,
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1C2024; line-height: 1.6; max-width: 600px;">
      <h2 style="margin-bottom: 16px;">New Portfolio Project Inquiry</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(inquiry.fullName)}</p>
      ${inquiry.companyName ? `<p><strong>Company / Organization:</strong> ${escapeHtml(inquiry.companyName)}</p>` : ''}
      <p><strong>Email:</strong> ${inquiry.email ? escapeHtml(inquiry.email) : 'Not provided'}</p>
      ${inquiry.whatsapp ? `<p><strong>WhatsApp:</strong> ${escapeHtml(inquiry.whatsapp)}</p>` : ''}
      ${inquiry.serviceInterest ? `<p><strong>Service Required:</strong> ${escapeHtml(inquiry.serviceInterest)}</p>` : ''}
      ${inquiry.estimatedBudget ? `<p><strong>Estimated Budget:</strong> ${escapeHtml(inquiry.estimatedBudget)}</p>` : ''}
      ${inquiry.projectTimeline ? `<p><strong>Project Timeline:</strong> ${escapeHtml(inquiry.projectTimeline)}</p>` : ''}
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #d4d8dd;" />
      <p><strong>Project Description:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(inquiry.message)}</p>
    </div>
  `;

  const result = await resend.emails.send({
    from: fromAddress,
    to: [recipient],
    replyTo: inquiry.email || undefined,
    subject,
    text: textLines.join('\n'),
    html,
  });

  if (result.error) {
    throw new Error(result.error.message || 'Resend failed to send inquiry email.');
  }

  return { id: result.data?.id || crypto.randomUUID() };
}

export function createContactServerApp(options: ContactServerOptions = {}) {
  const recentSubmissionIds = new Map<string, SubmissionEntry>();
  const recentPayloadFingerprints = new Map<string, SubmissionEntry>();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        ok: false,
        error: 'Invalid request payload.',
        fieldErrors: {},
      });
      return;
    }

    const raw = body as Record<string, unknown>;
    const deliveryMode = raw.deliveryMode === 'whatsapp' ? 'whatsapp' : 'email';

    const candidate = {
      fullName: raw.fullName,
      companyName: raw.companyName === undefined ? '' : raw.companyName,
      email: raw.email === undefined ? '' : raw.email,
      whatsapp: raw.whatsapp === undefined ? '' : raw.whatsapp,
      serviceInterest: raw.serviceInterest === undefined ? '' : raw.serviceInterest,
      estimatedBudget: raw.estimatedBudget === undefined ? '' : raw.estimatedBudget,
      projectTimeline: raw.projectTimeline === undefined ? '' : raw.projectTimeline,
      message: raw.message,
    };

    const parsed = contactFormSchema.safeParse(candidate);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === 'string' && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      const firstError = Object.values(fieldErrors)[0] ?? 'Please review the highlighted fields.';
      res.status(400).json({
        ok: false,
        error: firstError,
        fieldErrors,
      });
      return;
    }

    const now = Date.now();
    pruneExpiredEntries(recentSubmissionIds, now);
    pruneExpiredEntries(recentPayloadFingerprints, now);

    const submissionId = typeof raw.submissionId === 'string' ? raw.submissionId.trim() : '';
    if (submissionId && submissionId.length <= 128 && recentSubmissionIds.has(submissionId)) {
      res.status(409).json({
        ok: false,
        error: 'This inquiry has already been submitted.',
      });
      return;
    }

    const clean: CleanContactInquiry = {
      fullName: parsed.data.fullName.trim(),
      companyName: parsed.data.companyName.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      whatsapp: parsed.data.whatsapp.trim(),
      serviceInterest: parsed.data.serviceInterest.trim(),
      estimatedBudget: parsed.data.estimatedBudget.trim(),
      projectTimeline: parsed.data.projectTimeline.trim(),
      message: parsed.data.message.trim(),
    };

    const fingerprint = crypto
      .createHash('sha256')
      .update(
        `${deliveryMode}|${clean.fullName}|${clean.email}|${clean.whatsapp}|${clean.estimatedBudget}|${clean.projectTimeline}|${clean.message}`,
      )
      .digest('hex');

    if (recentPayloadFingerprints.has(fingerprint)) {
      res.status(409).json({
        ok: false,
        error: 'Duplicate inquiry detected. Please wait a moment before submitting again.',
      });
      return;
    }

    if (deliveryMode === 'email') {
      const sendEmailFn = options.sendEmail ?? defaultResendEmailSender;
      try {
        const emailResult = await sendEmailFn(clean);
        if (submissionId && submissionId.length <= 128) {
          recentSubmissionIds.set(submissionId, { timestamp: now });
        }
        recentPayloadFingerprints.set(fingerprint, { timestamp: now });

        res.status(200).json({
          ok: true,
          channel: 'email',
          id: emailResult.id,
          receivedAt: new Date(now).toISOString(),
        });
      } catch (err) {
        const errorObj = err as Error & { code?: string };
        if (errorObj.code === 'EMAIL_NOT_CONFIGURED') {
          res.status(503).json({
            ok: false,
            configured: false,
            error: errorObj.message,
          });
          return;
        }
        res.status(502).json({
          ok: false,
          error: 'Could not send email right now. Please try WhatsApp or try again shortly.',
        });
      }
      return;
    }

    // Delivery Mode: WhatsApp
    const configuredWhatsapp =
      options.whatsappNumber?.trim() ||
      process.env.WHATSAPP_NUMBER?.trim() ||
      CONTACT_DETAILS.whatsappNumber;
    const whatsappUrl = formatWhatsAppUrl(clean, configuredWhatsapp);

    if (submissionId && submissionId.length <= 128) {
      recentSubmissionIds.set(submissionId, { timestamp: now });
    }
    recentPayloadFingerprints.set(fingerprint, { timestamp: now });

    res.status(200).json({
      ok: true,
      channel: 'whatsapp',
      id: crypto.randomUUID(),
      whatsappUrl,
      receivedAt: new Date(now).toISOString(),
    });
  });

  return app;
}

async function startServer() {
  const app = createContactServerApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
