import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { THRYVANE_INFO } from '../data/personal';
import { MascotLogo } from './MascotLogo';

export function Thryvane() {
  return (
    <section
      id="thryvane"
      className="border-b border-[#484E54]/60 bg-[#30353A] py-20 text-[#E8EAEC] sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#484E54] bg-gradient-to-br from-[#24282C] to-[#1C2024] p-8 text-[#E8EAEC] shadow-2xl sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.18em]">
                <span className="text-[#E8EAEC]">{THRYVANE_INFO.brand}</span>
                <span aria-hidden="true" className="text-[#484E54]">
                  ·
                </span>
                <span className="text-[#AFB5BB]">{THRYVANE_INFO.position}</span>
              </div>

              <h2
                style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}
                className="mt-4 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
              >
                {THRYVANE_INFO.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#AFB5BB] sm:text-base">
                {THRYVANE_INFO.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={THRYVANE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#15191D] shadow-md transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <span>EXPLORE THRYVANE</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={THRYVANE_INFO.directMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#484E54] bg-[#292E33] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] hover:bg-[#30353A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#AFB5BB]" aria-hidden="true" />
                  <span>MESSAGE THRYVANE</span>
                </a>
              </div>

              <p className="mt-3 text-xs text-[#858D95]">
                Direct message link not opening?{' '}
                <a
                  href={THRYVANE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#AFB5BB] underline underline-offset-4 hover:text-[#E8EAEC]"
                >
                  Open Thryvane Instagram profile
                </a>
              </p>
            </div>

            <div className="flex flex-col items-center justify-center lg:col-span-4">
              <div className="flex flex-col items-center rounded-2xl border border-[#484E54] bg-[#15191D] p-8 text-center shadow-xl">
                <MascotLogo size="xl" className="border-2 border-[#484E54]" />
                <p className="mt-4 font-display text-base font-bold tracking-wide text-[#E8EAEC]">
                  THRYVANE TECHNOLOGIES
                </p>
                <p className="mt-1 text-xs font-medium text-[#AFB5BB]">
                  Founded by Abdul Rehman Faisal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
