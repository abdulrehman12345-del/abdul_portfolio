import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/services';
import { CONTACT_DETAILS } from '../data/social-links';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  validateInquiryInput,
} from '../lib/portfolio';

interface ContactProps {
  preselectedService: string;
}

export function Contact({ preselectedService }: ContactProps) {
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [serviceInterest, setServiceInterest] = useState(preselectedService);
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedChannel, setPreparedChannel] = useState<'email' | 'whatsapp' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceInterest(preselectedService);
      setComposerOpen(true);
      setPreparedChannel(null);
    }
  }, [preselectedService]);

  const payload = { senderName, serviceInterest, message };
  const generatedMailto = buildMailtoInquiryUrl(payload);
  const generatedWhatsapp = buildWhatsAppInquiryUrl(payload);

  const handlePrepare = (channel: 'email' | 'whatsapp') => {
    const check = validateInquiryInput(payload);
    if (!check.valid) {
      setValidationError(check.error);
      setPreparedChannel(null);
      return;
    }
    setValidationError(null);
    setPreparedChannel(channel);
  };

  return (
    <section
      id="contact"
      className="border-b border-[#484E54]/60 bg-[#1C2024] py-20 text-[#E8EAEC] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Bold Closing Call to Action */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              DIRECT COMMUNICATION
            </p>
            <h2
              style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)' }}
              className="mt-4 font-display font-bold leading-[1.03] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
            >
              GOT A PROJECT?
              <span className="block text-[#AFB5BB]">LET&apos;S BUILD IT TOGETHER.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#AFB5BB]">
              Got an idea or exciting opportunity? Let&apos;s turn it into something real.
            </p>

            {/* Primary Contact Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setComposerOpen((prev) => !prev);
                  setValidationError(null);
                }}
                aria-expanded={composerOpen}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-5 py-3 text-xs font-semibold tracking-wider text-[#15191D] shadow-md transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>START A PROJECT</span>
              </button>

              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#484E54] bg-[#292E33] px-5 py-3 text-xs font-semibold tracking-wider text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] hover:bg-[#30353A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
              >
                <MessageCircle className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                <span>CHAT ON WHATSAPP</span>
              </a>

              <a
                href={CONTACT_DETAILS.emailHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#484E54] bg-[#292E33] px-5 py-3 text-xs font-semibold tracking-wider text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] hover:bg-[#30353A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
              >
                <Mail className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                <span>SEND EMAIL</span>
              </a>
            </div>

            {/* Interactive Project Inquiry Composer (visitor-confirmed launch, never fake auto-send) */}
            {composerOpen && (
              <div className="mt-8 rounded-2xl border border-[#484E54] bg-[#15191D] p-6 shadow-xl">
                <div className="flex items-center justify-between gap-4 border-b border-[#484E54]/60 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#E8EAEC]">
                      Prepare Your Project Message
                    </h3>
                    <p className="mt-0.5 text-xs text-[#858D95]">
                      Draft your inquiry below, then confirm to open Email or WhatsApp.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    aria-label="Close project message composer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#484E54] text-[#AFB5BB] transition-colors hover:border-[#AFB5BB] hover:text-[#E8EAEC]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#E8EAEC]"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        setPreparedChannel(null);
                      }}
                      placeholder="e.g. Ali Raza"
                      className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3.5 py-2.5 text-sm text-[#E8EAEC] placeholder:text-[#858D95] focus:border-[#AFB5BB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-xs font-semibold text-[#E8EAEC]"
                    >
                      Service (Optional)
                    </label>
                    <select
                      id="inquiry-service"
                      value={serviceInterest}
                      onChange={(e) => {
                        setServiceInterest(e.target.value);
                        setPreparedChannel(null);
                      }}
                      className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3.5 py-2.5 text-sm text-[#E8EAEC] focus:border-[#AFB5BB] focus:outline-none"
                    >
                      <option value="">General Project Inquiry</option>
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.number}. {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-[#E8EAEC]"
                  >
                    Project Summary
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setPreparedChannel(null);
                    }}
                    placeholder="Share a quick overview of what you want to build..."
                    className="mt-1.5 w-full rounded-lg border border-[#484E54] bg-[#24282C] px-3.5 py-2.5 text-sm text-[#E8EAEC] placeholder:text-[#858D95] focus:border-[#AFB5BB] focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-[#E8EAEC]">
                    {validationError}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handlePrepare('whatsapp')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2 text-xs font-semibold text-[#15191D] transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
                  >
                    Preview WhatsApp Message
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePrepare('email')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#484E54] bg-[#292E33] px-4 py-2 text-xs font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB]"
                  >
                    Preview Email Draft
                  </button>
                </div>

                {preparedChannel && (
                  <div className="mt-5 rounded-xl border border-[#484E54] bg-[#24282C] p-4">
                    <p className="text-xs font-semibold text-[#E8EAEC]">
                      Ready to confirm &amp; send
                    </p>
                    <p className="mt-1 text-xs text-[#AFB5BB]">
                      Click below to open your {preparedChannel === 'whatsapp' ? 'WhatsApp' : 'Email'} app with your message pre-filled. Nothing is sent until you confirm there.
                    </p>
                    <a
                      href={preparedChannel === 'whatsapp' ? generatedWhatsapp : generatedMailto}
                      target={preparedChannel === 'whatsapp' ? '_blank' : undefined}
                      rel={preparedChannel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                      className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2 text-xs font-semibold text-[#15191D] transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
                    >
                      <span>
                        {preparedChannel === 'whatsapp' ? 'Open WhatsApp Now' : 'Open Email Client Now'}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Direct Social & Messaging Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#484E54] bg-[#292E33] p-6 shadow-md">
              <p className="text-xs font-semibold tracking-wider text-[#AFB5BB]">
                EMAIL &amp; WHATSAPP
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href={CONTACT_DETAILS.emailHref}
                  className="flex items-center justify-between rounded-xl border border-[#484E54]/80 bg-[#15191D] px-4 py-3 text-sm transition-colors hover:border-[#AFB5BB]"
                >
                  <span className="truncate font-medium text-[#E8EAEC]">
                    {CONTACT_DETAILS.email}
                  </span>
                  <span className="ml-3 shrink-0 text-xs font-semibold text-[#AFB5BB]">
                    SEND EMAIL
                  </span>
                </a>
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#484E54]/80 bg-[#15191D] px-4 py-3 text-sm transition-colors hover:border-[#AFB5BB]"
                >
                  <span className="font-mono text-xs text-[#E8EAEC]">
                    +{CONTACT_DETAILS.whatsappNumber}
                  </span>
                  <span className="ml-3 shrink-0 text-xs font-semibold text-[#AFB5BB]">
                    CHAT ON WHATSAPP
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#484E54] bg-[#292E33] p-6 shadow-md">
              <p className="text-xs font-semibold tracking-wider text-[#AFB5BB]">
                INSTAGRAM &amp; PROFILES
              </p>
              <div className="mt-4 space-y-3">
                {/* Personal Instagram DM + Fallback */}
                <div className="rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Instagram className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#E8EAEC]">
                        Personal Instagram
                      </span>
                    </div>
                    <a
                      href={CONTACT_DETAILS.personalInstagramDm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-md bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-3 py-1.5 text-xs font-semibold text-[#15191D] transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
                    >
                      <span>MESSAGE ME</span>
                    </a>
                  </div>
                  <a
                    href={CONTACT_DETAILS.personalInstagramProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-[#858D95] underline underline-offset-4 hover:text-[#E8EAEC]"
                  >
                    Profile fallback: @the__abdul.rehman
                  </a>
                </div>

                {/* Thryvane Instagram DM + Fallback */}
                <div className="rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Instagram className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#E8EAEC]">
                        Thryvane Instagram
                      </span>
                    </div>
                    <a
                      href={CONTACT_DETAILS.thryvaneInstagramDm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#484E54] bg-[#292E33] px-3 py-1.5 text-xs font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] hover:bg-[#30353A]"
                    >
                      <span>MESSAGE THRYVANE</span>
                    </a>
                  </div>
                  <a
                    href={CONTACT_DETAILS.thryvaneInstagramProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-[#858D95] underline underline-offset-4 hover:text-[#E8EAEC]"
                  >
                    Profile fallback: @thryvane_technologies
                  </a>
                </div>

                {/* GitHub & LinkedIn */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
