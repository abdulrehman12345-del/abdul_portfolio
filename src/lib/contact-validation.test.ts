import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import {
  contactFormSchema,
  isValidCompanyName,
  isValidFullName,
  isValidOptionalEmail,
  isValidOptionalWhatsApp,
  isValidProjectDetails,
} from './contact-validation.ts';
import { createContactServerApp } from '../../server.ts';

test('Full Name accepts letters, spaces, hyphens, apostrophes and rejects numbers/symbols', () => {
  assert.equal(isValidFullName('Abdul Rehman').valid, true);
  assert.equal(isValidFullName('Ali Khan').valid, true);
  assert.equal(isValidFullName("O'Connor").valid, true);
  assert.equal(isValidFullName('Jean-Luc').valid, true);

  assert.equal(isValidFullName('').valid, false);
  assert.equal(isValidFullName('   ').valid, false);
  assert.equal(isValidFullName('A').valid, false);
  assert.equal(isValidFullName('John123').valid, false);
  assert.equal(isValidFullName('Ali@Khan').valid, false);
  assert.equal(isValidFullName('12345').valid, false);
  assert.equal(isValidFullName('Ali 🚀').valid, false);
  assert.equal(isValidFullName('A'.repeat(61)).valid, false);
});

test('Company Name is optional, accepts business names, and rejects whitespace-only input', () => {
  assert.equal(isValidCompanyName('').valid, true);
  assert.equal(isValidCompanyName('Thryvane Technologies').valid, true);
  assert.equal(isValidCompanyName('Northbridge & Co. (Pvt) Ltd.').valid, true);
  assert.equal(isValidCompanyName('Studio 42').valid, true);

  assert.equal(isValidCompanyName('   ').valid, false);
  assert.equal(isValidCompanyName('<script>').valid, false);
});

test('Email is optional when empty and validates strict format when provided', () => {
  assert.equal(isValidOptionalEmail('').valid, true);
  assert.equal(isValidOptionalEmail('abdul@gmail.com').valid, true);
  assert.equal(isValidOptionalEmail('hello@company.com').valid, true);

  assert.equal(isValidOptionalEmail('   ').valid, false);
  assert.equal(isValidOptionalEmail('abdulgmail.com').valid, false);
  assert.equal(isValidOptionalEmail('abdul@').valid, false);
  assert.equal(isValidOptionalEmail('@gmail.com').valid, false);
  assert.equal(isValidOptionalEmail('abdul@@gmail.com').valid, false);
  assert.equal(isValidOptionalEmail('abdul@domain').valid, false);
  assert.equal(isValidOptionalEmail('abdul @gmail.com').valid, false);
});

test('WhatsApp number is optional, supports international formats, and rejects letters/incomplete numbers', () => {
  assert.equal(isValidOptionalWhatsApp('').valid, true);
  assert.equal(isValidOptionalWhatsApp('+92 342 2469685').valid, true);
  assert.equal(isValidOptionalWhatsApp('+1 415 555 2671').valid, true);
  assert.equal(isValidOptionalWhatsApp('+44 7911 123456').valid, true);
  assert.equal(isValidOptionalWhatsApp('0342 2469685').valid, true);

  assert.equal(isValidOptionalWhatsApp('   ').valid, false);
  assert.equal(isValidOptionalWhatsApp('abc').valid, false);
  assert.equal(isValidOptionalWhatsApp('+92 abc 2469685').valid, false);
  assert.equal(isValidOptionalWhatsApp('12345').valid, false);
  assert.equal(isValidOptionalWhatsApp('+92 342').valid, false);
});

test('Project Details enforces mandatory 20-2000 characters and rejects whitespace-only', () => {
  assert.equal(isValidProjectDetails('').valid, false);
  assert.equal(isValidProjectDetails('                    ').valid, false);
  assert.equal(isValidProjectDetails('Too short').valid, false);
  assert.equal(isValidProjectDetails('Need a modern responsive Next.js portfolio built cleanly.').valid, true);
  assert.equal(isValidProjectDetails('a'.repeat(2000)).valid, true);
  assert.equal(isValidProjectDetails('a'.repeat(2001)).valid, false);
});

test('contactFormSchema allows submitting without optional fields and catches invalid ones', () => {
  const validMinimal = contactFormSchema.safeParse({
    fullName: 'Abdul Rehman',
    companyName: '',
    email: '',
    whatsapp: '',
    serviceInterest: '',
    estimatedBudget: '',
    projectTimeline: '',
    message: 'Looking to build an architectural web application for our brand.',
  });
  assert.equal(validMinimal.success, true);

  const invalidEmailAndName = contactFormSchema.safeParse({
    fullName: 'John123',
    companyName: '   ',
    email: 'abdul@@gmail.com',
    whatsapp: 'invalid-phone',
    serviceInterest: '',
    estimatedBudget: '',
    projectTimeline: '',
    message: 'Too short',
  });
  assert.equal(invalidEmailAndName.success, false);
  if (!invalidEmailAndName.success) {
    assert.equal(invalidEmailAndName.error.issues.length, 5);
  }
});

test('Backend /api/contact validates server-side, uses Resend when configured, refuses fake email success when unconfigured, builds WhatsApp links, and blocks duplicates', async () => {
  const prevApiKey = process.env.RESEND_API_KEY;
  const prevRecipient = process.env.CONTACT_RECIPIENT_EMAIL;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_RECIPIENT_EMAIL;

  let emailedInquiryCount = 0;
  const unconfiguredApp = createContactServerApp({ whatsappNumber: '923422469685' });
  const unconfiguredServer = http.createServer(unconfiguredApp);
  await new Promise<void>((resolve) => unconfiguredServer.listen(0, '127.0.0.1', resolve));

  try {
    const address = unconfiguredServer.address();
    if (!address || typeof address === 'string') {
      throw new Error('Unexpected server address');
    }
    const baseUrl = `http://127.0.0.1:${address.port}`;

    // Email mode when Resend env vars are missing MUST NOT fake success (returns 503)
    const missingEnvRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deliveryMode: 'email',
        fullName: 'Ali Khan',
        message: 'Need a scalable web dashboard built cleanly for our operations.',
      }),
    });
    assert.equal(missingEnvRes.status, 503);
  } finally {
    await new Promise<void>((resolve, reject) =>
      unconfiguredServer.close((err) => (err ? reject(err) : resolve())),
    );
  }

  const configuredApp = createContactServerApp({
    whatsappNumber: '923422469685',
    sendEmail: async () => {
      emailedInquiryCount += 1;
      return { id: 'resend_msg_123' };
    },
  });
  const server = http.createServer(configuredApp);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Unexpected server address');
    }
    const baseUrl = `http://127.0.0.1:${address.port}`;

    // Invalid payload rejected by backend
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deliveryMode: 'email',
        fullName: 'Ali123',
        email: 'bad@',
        message: 'short',
      }),
    });
    assert.equal(badRes.status, 400);
    const badJson = (await badRes.json()) as { ok: boolean; fieldErrors: Record<string, string> };
    assert.equal(badJson.ok, false);
    assert.ok(badJson.fieldErrors.fullName);
    assert.ok(badJson.fieldErrors.email);
    assert.ok(badJson.fieldErrors.message);

    // Valid Email submission without email/company/whatsapp succeeds via Resend sender
    const emailPayload = {
      deliveryMode: 'email',
      fullName: 'Ali Khan',
      companyName: '',
      email: '',
      whatsapp: '',
      serviceInterest: 'Full Stack Web Development',
      estimatedBudget: '$1,500 – $3,500',
      projectTimeline: 'Standard (3–4 Weeks)',
      message: 'We need a complete full-stack web platform built from scratch.',
      submissionId: 'test-sub-email-001',
    };

    const okEmailRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailPayload),
    });
    assert.equal(okEmailRes.status, 200);
    const okEmailJson = (await okEmailRes.json()) as { ok: boolean; id: string; channel: string };
    assert.equal(okEmailJson.ok, true);
    assert.equal(okEmailJson.channel, 'email');
    assert.equal(okEmailJson.id, 'resend_msg_123');
    assert.equal(emailedInquiryCount, 1);

    // Duplicate email submission blocked cleanly
    const dupRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailPayload),
    });
    assert.equal(dupRes.status, 409);

    // Valid WhatsApp delivery returns prefilled wa.me link with budget & timeline
    const waRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deliveryMode: 'whatsapp',
        fullName: 'Abdul Rehman',
        estimatedBudget: '$3,500 – $7,500',
        projectTimeline: 'Urgent (1–2 Weeks)',
        message: 'Looking to build an e-commerce store with admin dashboard.',
        submissionId: 'test-sub-wa-002',
      }),
    });
    assert.equal(waRes.status, 200);
    const waJson = (await waRes.json()) as { ok: boolean; channel: string; whatsappUrl: string };
    assert.equal(waJson.ok, true);
    assert.equal(waJson.channel, 'whatsapp');
    assert.ok(waJson.whatsappUrl.startsWith('https://wa.me/923422469685?text='));
    assert.ok(decodeURIComponent(waJson.whatsappUrl).includes('$3,500 – $7,500'));
    assert.ok(decodeURIComponent(waJson.whatsappUrl).includes('Urgent (1–2 Weeks)'));
  } finally {
    if (prevApiKey !== undefined) process.env.RESEND_API_KEY = prevApiKey;
    if (prevRecipient !== undefined) process.env.CONTACT_RECIPIENT_EMAIL = prevRecipient;
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  }
});
