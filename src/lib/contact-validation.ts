import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { z } from 'zod';

export const PROJECT_DETAILS_MIN = 20;
export const PROJECT_DETAILS_MAX = 2000;

const NAME_ALLOWED_REGEX = /^[\p{L}\s'-]+$/u;
const COMPANY_ALLOWED_REGEX = /^[\p{L}\p{N}\s&.,'()/-]+$/u;
const EMAIL_LOCAL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const EMAIL_LABEL_REGEX = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/;
const EMAIL_TLD_REGEX = /^[A-Za-z]{2,24}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;

export function isValidFullName(raw: string): { valid: boolean; error?: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!NAME_ALLOWED_REGEX.test(trimmed)) {
    return { valid: false, error: 'Name must contain letters only.' };
  }
  const letterCount = trimmed.replace(/[^\p{L}]/gu, '').length;
  if (trimmed.length < 2 || letterCount < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.' };
  }
  if (trimmed.length > 60) {
    return { valid: false, error: 'Name must not exceed 60 characters.' };
  }
  return { valid: true };
}

export function isValidCompanyName(raw: string): { valid: boolean; error?: string } {
  if (raw === '') {
    return { valid: true };
  }
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Company name cannot be blank spaces.' };
  }
  if (trimmed.length > 100) {
    return { valid: false, error: 'Company name must not exceed 100 characters.' };
  }
  if (!COMPANY_ALLOWED_REGEX.test(trimmed) || !/[\p{L}\p{N}]/u.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid company name.' };
  }
  return { valid: true };
}

export function isValidOptionalEmail(raw: string): { valid: boolean; error?: string } {
  if (raw === '') {
    return { valid: true };
  }
  if (raw.trim().length === 0 || /\s/.test(raw)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const parts = raw.split('@');
  if (parts.length !== 2) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const [local, domain] = parts;
  if (
    !local ||
    local.length > 64 ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !EMAIL_LOCAL_REGEX.test(local)
  ) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (
    !domain ||
    domain.length > 253 ||
    !domain.includes('.') ||
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    domain.includes('..')
  ) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const domainLabels = domain.split('.');
  if (domainLabels.length < 2) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const allLabelsValid = domainLabels.every(
    (label) => label.length >= 1 && label.length <= 63 && EMAIL_LABEL_REGEX.test(label),
  );
  const tld = domainLabels[domainLabels.length - 1];
  if (!allLabelsValid || !EMAIL_TLD_REGEX.test(tld)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  return { valid: true };
}

export function isValidOptionalWhatsApp(raw: string): { valid: boolean; error?: string } {
  if (raw === '') {
    return { valid: true };
  }
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Please enter a valid WhatsApp number.' };
  }
  if (/\p{L}/u.test(trimmed) || !PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid WhatsApp number.' };
  }
  if (trimmed.indexOf('+', 1) !== -1) {
    return { valid: false, error: 'Please enter a valid WhatsApp number.' };
  }

  const compact = trimmed.replace(/[\s()-]/g, '');
  const parsed = compact.startsWith('+')
    ? parsePhoneNumberFromString(compact)
    : parsePhoneNumberFromString(compact, 'PK');

  if (!parsed || !parsed.isValid()) {
    return { valid: false, error: 'Please enter a valid WhatsApp number.' };
  }

  return { valid: true };
}

export function isValidProjectDetails(raw: string): { valid: boolean; error?: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Please enter your project details.' };
  }
  if (trimmed.length < PROJECT_DETAILS_MIN) {
    return {
      valid: false,
      error: `Project details must contain at least ${PROJECT_DETAILS_MIN} characters.`,
    };
  }
  if (raw.length > PROJECT_DETAILS_MAX) {
    return {
      valid: false,
      error: `Project details must not exceed ${PROJECT_DETAILS_MAX} characters.`,
    };
  }
  return { valid: true };
}

export const BUDGET_OPTIONS = [
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500 – $7,500',
  '$7,500+',
  'Flexible / To Be Discussed',
] as const;

export const TIMELINE_OPTIONS = [
  'Urgent (1–2 Weeks)',
  'Standard (3–4 Weeks)',
  'Medium (1–2 Months)',
  'Long-Term (3+ Months)',
  'Flexible',
] as const;

export const contactFormSchema = z.object({
  fullName: z.string().superRefine((val, ctx) => {
    const check = isValidFullName(val);
    if (!check.valid) {
      ctx.addIssue({ code: 'custom', message: check.error ?? 'Please enter your full name.' });
    }
  }),
  companyName: z.string().superRefine((val, ctx) => {
    const check = isValidCompanyName(val);
    if (!check.valid) {
      ctx.addIssue({
        code: 'custom',
        message: check.error ?? 'Please enter a valid company name.',
      });
    }
  }),
  email: z.string().superRefine((val, ctx) => {
    const check = isValidOptionalEmail(val);
    if (!check.valid) {
      ctx.addIssue({
        code: 'custom',
        message: check.error ?? 'Please enter a valid email address.',
      });
    }
  }),
  whatsapp: z.string().superRefine((val, ctx) => {
    const check = isValidOptionalWhatsApp(val);
    if (!check.valid) {
      ctx.addIssue({
        code: 'custom',
        message: check.error ?? 'Please enter a valid WhatsApp number.',
      });
    }
  }),
  serviceInterest: z.string().max(120, 'Selected service is too long.'),
  estimatedBudget: z.string().max(80, 'Selected budget option is too long.'),
  projectTimeline: z.string().max(80, 'Selected timeline option is too long.'),
  message: z.string().superRefine((val, ctx) => {
    const check = isValidProjectDetails(val);
    if (!check.valid) {
      ctx.addIssue({
        code: 'custom',
        message: check.error ?? 'Project details must contain at least 20 characters.',
      });
    }
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
