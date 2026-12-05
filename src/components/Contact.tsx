import { useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/services';
import { CONTACT_DETAILS } from '../data/social-links';
import {
  BUDGET_OPTIONS,
  PROJECT_DETAILS_MAX,
  PROJECT_DETAILS_MIN,
  TIMELINE_OPTIONS,
  contactFormSchema,
  type ContactFormValues,
} from '../lib/contact-validation';

interface ContactProps {
  preselectedService: string;
}

type ValidatableFieldName = 'fullName' | 'companyName' | 'email' | 'whatsapp' | 'message';
type DeliveryMode = 'email' | 'whatsapp';

function createSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function Contact({ preselectedService }: ContactProps) {
  const [activeDelivery, setActiveDelivery] = useState<DeliveryMode | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    id: string;
    channel: DeliveryMode;
    whatsappUrl?: string;
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);
  const submissionIdRef = useRef<string>(createSubmissionId());
  const lastSubmittedSignatureRef = useRef<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    reset,
    formState: { errors, touchedFields, dirtyFields, isSubmitting, submitCount },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'all',
    reValidateMode: 'onChange',
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      whatsapp: '',
      serviceInterest: preselectedService || '',
      estimatedBudget: '',
      projectTimeline: '',
      message: '',
    },
  });

  const watchedValues = watch();

  useEffect(() => {
    if (preselectedService) {
      setValue('serviceInterest', preselectedService, { shouldDirty: true });
      setSubmissionResult(null);
      setServerError(null);
    }
  }, [preselectedService, setValue]);

  const getFieldVisualState = (field: ValidatableFieldName) => {
    const value = watchedValues[field] ?? '';
    const interacted = Boolean(touchedFields[field] || dirtyFields[field] || submitCount > 0);
    const errorMessage = interacted ? errors[field]?.message : undefined;
    const isValidSuccess = interacted && !errors[field] && value.trim().length > 0;

    return {
      errorMessage,
      isValidSuccess,
      borderClass: errorMessage
        ? 'border-rose-500/80 focus:border-rose-400'
        : isValidSuccess
          ? 'border-emerald-500/70 focus:border-emerald-400'
          : 'border-[#484E54] focus:border-[#AFB5BB]',
    };
  };

  const resetSubmissionGuardOnChange = () => {
    setServerError(null);
    if (submissionResult) {
      setSubmissionResult(null);
      submissionIdRef.current = createSubmissionId();
    }
  };

  const submitInquiry = async (values: ContactFormValues, deliveryMode: DeliveryMode) => {
    if (inFlightRef.current) {
      return;
    }

    const signature = JSON.stringify({
      deliveryMode,
      fullName: values.fullName.trim(),
      companyName: values.companyName.trim(),
      email: values.email.trim().toLowerCase(),
      whatsapp: values.whatsapp.trim(),
      serviceInterest: values.serviceInterest.trim(),
      estimatedBudget: values.estimatedBudget.trim(),
      projectTimeline: values.projectTimeline.trim(),
      message: values.message.trim(),
    });

    if (lastSubmittedSignatureRef.current === signature && submissionResult) {
      setServerError('This inquiry has already been submitted.');
      return;
    }

    inFlightRef.current = true;
    setActiveDelivery(deliveryMode);
    setServerError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          deliveryMode,
          submissionId: submissionIdRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        channel?: DeliveryMode;
        whatsappUrl?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          for (const [key, msg] of Object.entries(data.fieldErrors)) {
            if (msg) {
              setError(key as keyof ContactFormValues, { type: 'server', message: msg });
            }
          }
        }
        setServerError(data.error ?? 'Unable to complete your request. Please review your details.');
        return;
      }

      lastSubmittedSignatureRef.current = signature;
      setSubmissionResult({
        id: data.id ?? submissionIdRef.current,
        channel: data.channel ?? deliveryMode,
        whatsappUrl: data.whatsappUrl,
      });
    } catch {
      setServerError('Network error while submitting your inquiry. Please try again.');
    } finally {
      inFlightRef.current = false;
      setActiveDelivery(null);
    }
  };

  const handleStartAnother = () => {
    reset({
      fullName: '',
      companyName: '',
      email: '',
      whatsapp: '',
      serviceInterest: preselectedService || '',
      estimatedBudget: '',
      projectTimeline: '',
      message: '',
    });
    setSubmissionResult(null);
    setServerError(null);
    lastSubmittedSignatureRef.current = null;
    submissionIdRef.current = createSubmissionId();
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  const fullNameField = register('fullName', { onChange: resetSubmissionGuardOnChange });
  const companyField = register('companyName', { onChange: resetSubmissionGuardOnChange });
  const emailField = register('email', { onChange: resetSubmissionGuardOnChange });
  const whatsappField = register('whatsapp', { onChange: resetSubmissionGuardOnChange });
  const serviceField = register('serviceInterest', { onChange: resetSubmissionGuardOnChange });
  const budgetField = register('estimatedBudget', { onChange: resetSubmissionGuardOnChange });
  const timelineField = register('projectTimeline', { onChange: resetSubmissionGuardOnChange });
  const messageField = register('message', { onChange: resetSubmissionGuardOnChange });

  const fullNameState = getFieldVisualState('fullName');
  const companyState = getFieldVisualState('companyName');
  const emailState = getFieldVisualState('email');
  const whatsappState = getFieldVisualState('whatsapp');
  const messageState = getFieldVisualState('message');

  const rawMessageLength = (watchedValues.message ?? '').length;
  const trimmedMessageLength = (watchedValues.message ?? '').trim().length;

  return (
    <section
      id="contact"
      className="border-b border-[#484E54]/60 bg-gradient-to-b from-[#1C2024] to-[#171B1F] py-24 text-[#E8EAEC] sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Independent Contact Section Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl border-b border-[#484E54]/60 pb-10"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
            CONTACT
          </p>
          <h2
            style={{ fontSize: 'clamp(2.35rem, 4.6vw, 3.85rem)' }}
            className="mt-3 font-display font-bold leading-[1.04] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
          >
            LET&apos;S BUILD SOMETHING GREAT.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#AFB5BB] sm:text-lg">
            Have an idea, a project or an opportunity? Let&apos;s turn it into something meaningful.
          </p>
        </motion.div>

        {/* Main Balanced 12-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Dedicated Contact Form (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <form
              onSubmit={handleSubmit((values) => submitInquiry(values, 'email'))}
              noValidate
              data-testid="hire-me-form"
              className="rounded-2xl border border-[#484E54] bg-[#15191D] p-6 shadow-2xl sm:p-8"
            >
              <div className="border-b border-[#484E54]/55 pb-5">
                <h3 className="font-display text-xl font-bold text-[#E8EAEC]">
                  Project Inquiry Form
                </h3>
                <p className="mt-1 text-xs text-[#858D95]">
                  Fields marked with * are required. Email, company, and WhatsApp are optional.
                </p>
              </div>

              {/* Row 1: Full Name (Required) & Company / Organization (Optional) */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Full Name <span className="text-[#AFB5BB]">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="inquiry-name"
                      data-testid="input-full-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Abdul Rehman"
                      aria-invalid={Boolean(fullNameState.errorMessage)}
                      aria-describedby={fullNameState.errorMessage ? 'error-full-name' : undefined}
                      {...fullNameField}
                      ref={(el) => {
                        fullNameField.ref(el);
                        nameInputRef.current = el;
                      }}
                      className={`w-full rounded-lg border bg-[#24282C] py-2.5 pl-3.5 pr-9 text-sm text-[#E8EAEC] placeholder:text-[#858D95] transition-colors focus:outline-none ${fullNameState.borderClass}`}
                    />
                    {fullNameState.isValidSuccess && (
                      <CheckCircle2
                        data-testid="valid-full-name"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400"
                      />
                    )}
                    {fullNameState.errorMessage && (
                      <AlertCircle
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400"
                      />
                    )}
                  </div>
                  {fullNameState.errorMessage && (
                    <p
                      id="error-full-name"
                      data-testid="error-full-name"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {fullNameState.errorMessage}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Company / Organization <span className="font-normal text-[#858D95]">(Optional)</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="inquiry-company"
                      data-testid="input-company-name"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. Thryvane Technologies"
                      aria-invalid={Boolean(companyState.errorMessage)}
                      aria-describedby={companyState.errorMessage ? 'error-company-name' : undefined}
                      {...companyField}
                      className={`w-full rounded-lg border bg-[#24282C] py-2.5 pl-3.5 pr-9 text-sm text-[#E8EAEC] placeholder:text-[#858D95] transition-colors focus:outline-none ${companyState.borderClass}`}
                    />
                    {companyState.isValidSuccess && (
                      <CheckCircle2
                        data-testid="valid-company-name"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400"
                      />
                    )}
                    {companyState.errorMessage && (
                      <AlertCircle
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400"
                      />
                    )}
                  </div>
                  {companyState.errorMessage && (
                    <p
                      id="error-company-name"
                      data-testid="error-company-name"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {companyState.errorMessage}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email Address (Optional) & WhatsApp Number (Optional) */}
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Email Address <span className="font-normal text-[#858D95]">(Optional)</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="inquiry-email"
                      data-testid="input-email"
                      type="email"
                      autoComplete="email"
                      placeholder="e.g. hello@company.com"
                      aria-invalid={Boolean(emailState.errorMessage)}
                      aria-describedby={emailState.errorMessage ? 'error-email' : undefined}
                      {...emailField}
                      className={`w-full rounded-lg border bg-[#24282C] py-2.5 pl-3.5 pr-9 text-sm text-[#E8EAEC] placeholder:text-[#858D95] transition-colors focus:outline-none ${emailState.borderClass}`}
                    />
                    {emailState.isValidSuccess && (
                      <CheckCircle2
                        data-testid="valid-email"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400"
                      />
                    )}
                    {emailState.errorMessage && (
                      <AlertCircle
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400"
                      />
                    )}
                  </div>
                  {emailState.errorMessage && (
                    <p
                      id="error-email"
                      data-testid="error-email"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {emailState.errorMessage}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-whatsapp"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    WhatsApp Number <span className="font-normal text-[#858D95]">(Optional)</span>
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="inquiry-whatsapp"
                      data-testid="input-whatsapp"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. +92 342 2469685"
                      aria-invalid={Boolean(whatsappState.errorMessage)}
                      aria-describedby={whatsappState.errorMessage ? 'error-whatsapp' : undefined}
                      {...whatsappField}
                      className={`w-full rounded-lg border bg-[#24282C] py-2.5 pl-3.5 pr-9 text-sm text-[#E8EAEC] placeholder:text-[#858D95] transition-colors focus:outline-none ${whatsappState.borderClass}`}
                    />
                    {whatsappState.isValidSuccess && (
                      <CheckCircle2
                        data-testid="valid-whatsapp"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400"
                      />
                    )}
                    {whatsappState.errorMessage && (
                      <AlertCircle
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400"
                      />
                    )}
                  </div>
                  {whatsappState.errorMessage && (
                    <p
                      id="error-whatsapp"
                      data-testid="error-whatsapp"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {whatsappState.errorMessage}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3: Service Required, Estimated Budget, Project Timeline Dropdowns */}
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Service Required
                  </label>
                  <select
                    id="inquiry-service"
                    data-testid="input-service"
                    {...serviceField}
                    className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3 py-2.5 text-sm text-[#E8EAEC] transition-colors focus:border-[#AFB5BB] focus:outline-none"
                  >
                    <option value="">General Project Inquiry</option>
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.number}. {srv.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="inquiry-budget"
                    data-testid="input-budget"
                    {...budgetField}
                    className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3 py-2.5 text-sm text-[#E8EAEC] transition-colors focus:border-[#AFB5BB] focus:outline-none"
                  >
                    <option value="">Select Budget (Optional)</option>
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-timeline"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Project Timeline
                  </label>
                  <select
                    id="inquiry-timeline"
                    data-testid="input-timeline"
                    {...timelineField}
                    className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3 py-2.5 text-sm text-[#E8EAEC] transition-colors focus:border-[#AFB5BB] focus:outline-none"
                  >
                    <option value="">Select Timeline (Optional)</option>
                    {TIMELINE_OPTIONS.map((timeline) => (
                      <option key={timeline} value={timeline}>
                        {timeline}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Project Description (Mandatory, 20-2000 chars + Live Counter) */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="inquiry-message"
                    className="text-xs font-semibold text-[#E8EAEC]"
                  >
                    Project Description <span className="text-[#AFB5BB]">*</span>
                  </label>
                  <span
                    data-testid="project-details-counter"
                    className={`font-mono text-[11px] tabular-nums ${
                      rawMessageLength > PROJECT_DETAILS_MAX
                        ? 'text-rose-400'
                        : trimmedMessageLength >= PROJECT_DETAILS_MIN
                          ? 'text-emerald-400'
                          : 'text-[#858D95]'
                    }`}
                  >
                    {rawMessageLength} / {PROJECT_DETAILS_MAX}
                  </span>
                </div>
                <div className="relative mt-1.5">
                  <textarea
                    id="inquiry-message"
                    data-testid="input-message"
                    rows={4}
                    maxLength={PROJECT_DETAILS_MAX + 50}
                    placeholder="Describe your project goals, features, and expectations (min 20 characters)..."
                    aria-invalid={Boolean(messageState.errorMessage)}
                    aria-describedby={messageState.errorMessage ? 'error-message' : undefined}
                    {...messageField}
                    className={`w-full rounded-lg border bg-[#24282C] py-2.5 pl-3.5 pr-9 text-sm text-[#E8EAEC] placeholder:text-[#858D95] transition-colors focus:outline-none ${messageState.borderClass}`}
                  />
                  {messageState.isValidSuccess && (
                    <CheckCircle2
                      data-testid="valid-message"
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-emerald-400"
                    />
                  )}
                  {messageState.errorMessage && (
                    <AlertCircle
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-rose-400"
                    />
                  )}
                </div>
                <div className="mt-1.5 flex items-start justify-between gap-3">
                  {messageState.errorMessage ? (
                    <p
                      id="error-message"
                      data-testid="error-message"
                      role="alert"
                      className="text-xs font-medium text-rose-400"
                    >
                      {messageState.errorMessage}
                    </p>
                  ) : (
                    <span className="text-[11px] text-[#858D95]">
                      {trimmedMessageLength < PROJECT_DETAILS_MIN
                        ? `${PROJECT_DETAILS_MIN - trimmedMessageLength} more character${
                            PROJECT_DETAILS_MIN - trimmedMessageLength === 1 ? '' : 's'
                          } needed`
                        : 'Project description looks clear'}
                    </span>
                  )}
                </div>
              </div>

              {serverError && (
                <p
                  role="alert"
                  data-testid="form-server-error"
                  className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/25 px-3.5 py-2.5 text-xs font-medium text-rose-300"
                >
                  {serverError}
                </p>
              )}

              {/* Two Clear Submission Options */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#484E54]/50 pt-6">
                <button
                  type="submit"
                  data-testid="submit-email-btn"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-5 py-3 text-xs font-semibold tracking-wider text-[#15191D] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F2F4F6] hover:to-[#D5DAE0] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isSubmitting && activeDelivery === 'email'
                      ? 'SENDING EMAIL...'
                      : 'SEND ME AN EMAIL'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="submit-whatsapp-btn"
                  disabled={isSubmitting}
                  onClick={handleSubmit((values) => submitInquiry(values, 'whatsapp'))}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#484E54] bg-[#24282C] px-5 py-3 text-xs font-semibold tracking-wider text-[#E8EAEC] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFB5BB] hover:bg-[#30353A] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                  <span>
                    {isSubmitting && activeDelivery === 'whatsapp'
                      ? 'PREPARING WHATSAPP...'
                      : 'SEND VIA WHATSAPP'}
                  </span>
                </button>

                {submissionResult && (
                  <button
                    type="button"
                    onClick={handleStartAnother}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#484E54]/70 bg-transparent px-4 py-3 text-xs font-semibold text-[#AFB5BB] transition-colors hover:border-[#AFB5BB] hover:text-[#E8EAEC]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>New Inquiry</span>
                  </button>
                )}
              </div>

              {/* Verified Submission Result Feedback */}
              {submissionResult && (
                <div
                  data-testid="inquiry-success-card"
                  className="mt-5 rounded-xl border border-emerald-500/45 bg-[#19211E] p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {submissionResult.channel === 'email'
                        ? 'Your inquiry has been sent to Abdul Rehman’s inbox.'
                        : 'Your WhatsApp inquiry is validated and ready.'}
                    </span>
                  </div>
                  {submissionResult.channel === 'whatsapp' && submissionResult.whatsappUrl ? (
                    <div className="mt-3 flex flex-col items-start gap-3">
                      <p className="text-xs text-[#AFB5BB]">
                        Click below to open WhatsApp with your complete project inquiry pre-filled.
                      </p>
                      <a
                        href={submissionResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="open-whatsapp-link"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2 text-xs font-semibold text-[#15191D] transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs text-[#AFB5BB]">
                      Thank you for reaching out. Abdul Rehman will review your project details and reply shortly.
                    </p>
                  )}
                </div>
              )}
            </form>
          </motion.div>

          {/* Right: Social Media Links (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 lg:col-span-4"
          >
            <div className="rounded-2xl border border-[#484E54] bg-[#292E33] p-6 shadow-md">
              <p className="text-xs font-semibold tracking-wider text-[#AFB5BB]">
                INSTAGRAM &amp; PROFILES
              </p>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
                  <div className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 shrink-0 text-[#AFB5BB]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#E8EAEC]">
                      Personal Instagram
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={CONTACT_DETAILS.personalInstagramProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#858D95] underline underline-offset-4 hover:text-[#E8EAEC]"
                    >
                      @the__abdul.rehman
                    </a>
                    <a
                      href={CONTACT_DETAILS.personalInstagramDm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-3 py-1.5 text-xs font-semibold text-[#15191D] transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
                    >
                      <span>MESSAGE ME</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
                  <div className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 shrink-0 text-[#AFB5BB]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#E8EAEC]">
                      Thryvane Instagram
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={CONTACT_DETAILS.thryvaneInstagramProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#858D95] underline underline-offset-4 hover:text-[#E8EAEC]"
                    >
                      @thryvane_technologies
                    </a>
                    <a
                      href={CONTACT_DETAILS.thryvaneInstagramDm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#484E54] bg-[#292E33] px-3 py-1.5 text-[11px] font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] hover:bg-[#30353A]"
                    >
                      <span>MESSAGE THRYVANE</span>
                    </a>
                  </div>
                </div>

                <a
                  href={CONTACT_DETAILS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#484E54]/80 bg-[#15191D] px-4 py-3 text-xs font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB]"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                    <span>VIEW GITHUB</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT_DETAILS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#484E54]/80 bg-[#15191D] px-4 py-3 text-xs font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB]"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                    <span>CONNECT ON LINKEDIN</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
