import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Download, FileText, Linkedin, MessageSquare, X } from 'lucide-react';
import { ASSETS, PERSONAL_INFO } from '../data/personal';
import { CONTACT_DETAILS } from '../data/social-links';
import { isValidPdfResponse } from '../lib/portfolio';
import { MascotLogo } from './MascotLogo';

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);
  const [cvStatus, setCvStatus] = useState<'idle' | 'checking' | 'missing'>('idle');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleDownloadCv = async () => {
    setCvStatus('checking');
    try {
      const response = await fetch(ASSETS.resumePdf, { method: 'HEAD' });
      const contentType = response.headers.get('content-type');
      if (isValidPdfResponse(contentType, response.ok)) {
        const link = document.createElement('a');
        link.href = ASSETS.resumePdf;
        link.download = 'Abdul_Rehman_Faisal_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setCvStatus('idle');
      } else {
        setCvStatus('missing');
      }
    } catch {
      setCvStatus('missing');
    }
  };

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: px * 10, y: py * 8 });
  };

  const resetParallax = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-gradient-to-b from-[#24282C] via-[#24282C] to-[#1C2024] pb-16 pt-10 sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Monochromatic Typography & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.16em] text-[#858D95]">
                <span className="text-[#AFB5BB]">{PERSONAL_INFO.greeting}</span>
                <span aria-hidden="true" className="text-[#484E54]">
                  /
                </span>
                <span className="text-[#E8EAEC]">{PERSONAL_INFO.availability}</span>
              </div>

              <h1
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4.1rem)' }}
                className="mt-5 font-display font-bold leading-[1.03] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
              >
                {PERSONAL_INFO.name}
              </h1>

              <p className="mt-4 font-display text-xl font-semibold tracking-tight text-[#AFB5BB] sm:text-2xl">
                {PERSONAL_INFO.headline}
              </p>

              {/* Roles */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#484E54]/60 pt-5 text-sm font-semibold tracking-wide text-[#E8EAEC]">
                <span>{PERSONAL_INFO.role}</span>
                <span aria-hidden="true" className="text-[#858D95]">
                  ·
                </span>
                <span className="text-[#AFB5BB]">{PERSONAL_INFO.secondaryRole}</span>
              </div>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#AFB5BB] sm:text-lg">
                {PERSONAL_INFO.heroSupporting}
              </p>
            </div>

            {/* Monochromatic Elevated Action Buttons */}
            <div className="mt-9 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#E8EAEC]/35 bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-5 py-3 text-xs font-semibold tracking-wider text-[#15191D] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F2F4F6] hover:to-[#D5DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#484E54] bg-gradient-to-b from-[#30353A] to-[#1C2024] px-5 py-3 text-xs font-semibold tracking-wider text-[#E8EAEC] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFB5BB] hover:from-[#3B4147] hover:to-[#24282C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <MessageSquare className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                  <span>LET&apos;S TALK</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_DETAILS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#484E54]/80 bg-[#292E33]/80 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#AFB5BB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFB5BB] hover:text-[#E8EAEC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  disabled={cvStatus === 'checking'}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#484E54]/80 bg-[#292E33]/80 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#AFB5BB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFB5BB] hover:text-[#E8EAEC] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{cvStatus === 'checking' ? 'CHECKING CV...' : 'DOWNLOAD CV'}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Pure Seamless Portrait + Soft Diffused Graphite Glow (NO box, NO border, NO shapes) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetParallax}
            className="relative flex items-end justify-center lg:col-span-6"
          >
            <div className="relative flex w-full max-w-[470px] items-end justify-center">
              {/* Soft diffused atmospheric charcoal/graphite light behind portrait */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(ellipse 56% 54% at 50% 43%, rgba(84, 92, 102, 0.46) 0%, rgba(50, 56, 63, 0.26) 46%, rgba(32, 36, 40, 0) 78%)',
                  transform: `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
                  transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="pointer-events-none absolute -inset-x-12 -inset-y-10"
              />

              {!portraitError ? (
                <img
                  src={ASSETS.profilePhoto}
                  alt="Portrait of Abdul Rehman Faisal, Full Stack Developer and Founder of Thryvane Technologies"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  style={{
                    transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
                    transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    filter: 'brightness(0.96) contrast(1.03)',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4.5%, black 56%, rgba(0, 0, 0, 0.52) 82%, transparent 99%), radial-gradient(ellipse 52% 54% at 50% 44%, black 56%, rgba(0, 0, 0, 0.7) 78%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4.5%, black 56%, rgba(0, 0, 0, 0.52) 82%, transparent 99%), radial-gradient(ellipse 52% 54% at 50% 44%, black 56%, rgba(0, 0, 0, 0.7) 78%, transparent 100%)',
                    maskComposite: 'intersect',
                    WebkitMaskComposite: 'source-in',
                  }}
                  className="relative z-10 h-auto w-full max-w-[430px] select-none object-contain"
                />
              ) : (
                <div className="relative z-10 flex flex-col items-center justify-center gap-3 py-20 text-center text-[#E8EAEC]">
                  <MascotLogo size="xl" decorative />
                  <span className="font-display text-lg font-semibold">
                    {PERSONAL_INFO.name}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Graceful Missing CV Modal */}
      {cvStatus === 'missing' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#15191D]/85 px-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#484E54] bg-[#24282C] p-6 text-[#E8EAEC] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#484E54] bg-[#30353A] text-[#E8EAEC]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 id="cv-dialog-title" className="font-display text-lg font-semibold">
                  Resume PDF Coming Soon
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCvStatus('idle')}
                aria-label="Close resume notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#484E54]/60 text-[#AFB5BB] transition-colors hover:bg-[#30353A] hover:text-[#E8EAEC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#AFB5BB]">
              The resume file (
              <span className="font-mono text-xs text-[#E8EAEC]">
                Abdul_Rehman_Faisal_Resume.pdf
              </span>
              ) is not uploaded yet. You can request a copy directly via email or WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT_DETAILS.emailHref}
                onClick={() => setCvStatus('idle')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2 text-xs font-semibold text-[#15191D] transition-colors hover:from-[#F2F4F6] hover:to-[#D5DAE0]"
              >
                Request via Email
              </a>
              <button
                type="button"
                onClick={() => setCvStatus('idle')}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-[#484E54] bg-[#292E33] px-4 py-2 text-xs font-semibold text-[#E8EAEC] transition-colors hover:border-[#AFB5BB]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
