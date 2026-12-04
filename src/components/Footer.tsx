import { PERSONAL_INFO } from '../data/personal';
import { CONTACT_DETAILS } from '../data/social-links';
import { getCopyrightYear } from '../lib/portfolio';
import { MascotLogo } from './MascotLogo';

export function Footer() {
  const year = getCopyrightYear();

  return (
    <footer className="bg-[#15191D] py-16 text-[#E8EAEC]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#484E54]/60 pb-12 md:grid-cols-12">
          {/* Brand Column with Mascot */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <MascotLogo size="md" decorative />
              <div>
                <p className="font-display text-base font-bold text-[#E8EAEC]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs font-medium text-[#AFB5BB]">
                  {PERSONAL_INFO.role}
                </p>
              </div>
            </div>
            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#858D95]">
              {PERSONAL_INFO.footerTagline}
            </p>
          </div>

          {/* 4 Structured Footer Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#AFB5BB]">
                PERSONAL
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#858D95]">
                <li>
                  <a href="#about" className="transition-colors hover:text-[#E8EAEC]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#skills" className="transition-colors hover:text-[#E8EAEC]">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#projects" className="transition-colors hover:text-[#E8EAEC]">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#E8EAEC]">
                    Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#AFB5BB]">
                CONNECT
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#858D95]">
                <li>
                  <a
                    href={CONTACT_DETAILS.personalInstagramProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#AFB5BB]">
                THRYVANE
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#858D95]">
                <li>
                  <a
                    href={CONTACT_DETAILS.thryvaneInstagramProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    Company Instagram
                  </a>
                </li>
                <li>
                  <a href="#thryvane" className="transition-colors hover:text-[#E8EAEC]">
                    Founder Identity
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#AFB5BB]">
                CONTACT
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#858D95]">
                <li>
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#E8EAEC]"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#858D95] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Pakistan · {PERSONAL_INFO.headline}</p>
        </div>
      </div>
    </footer>
  );
}
