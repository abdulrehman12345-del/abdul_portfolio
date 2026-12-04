import { MapPin } from 'lucide-react';
import { ABOUT_INFO, JOURNEY_INFO, PERSONAL_INFO } from '../data/personal';

export function Journey() {
  return (
    <>
      {/* About Section — Secondary Graphite Surface (#30353A) */}
      <section
        id="about"
        className="border-b border-[#484E54]/60 bg-[#30353A] py-20 text-[#E8EAEC] sm:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
                ABOUT
              </p>
              <h2
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
                className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
              >
                {ABOUT_INFO.heading}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#AFB5BB] sm:text-base">
                {ABOUT_INFO.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {ABOUT_INFO.highlights.map((item, idx) => (
                <div
                  key={item}
                  className="flex flex-col justify-between rounded-xl border border-[#484E54] bg-[#292E33] p-5 shadow-sm transition-colors hover:border-[#AFB5BB]/80"
                >
                  <span className="font-mono text-xs tabular-nums text-[#AFB5BB]">
                    0{idx + 1}
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold text-[#E8EAEC]">
                    {item}
                  </p>
                </div>
              ))}

              {/* Compact Personal Introduction Card */}
              <div className="rounded-xl border border-[#484E54] bg-[#24282C] p-6 shadow-md sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-base font-bold tracking-wide text-[#E8EAEC]">
                    {ABOUT_INFO.cardTitle}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AFB5BB]">
                    <MapPin className="h-3.5 w-3.5 text-[#E8EAEC]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.location}</span>
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#AFB5BB]">
                  {ABOUT_INFO.cardSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline Section — Primary Background (#24282C) */}
      <section
        id="experience"
        className="border-b border-[#484E54]/60 bg-[#24282C] py-20 text-[#E8EAEC] sm:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
                EXPERIENCE TIMELINE
              </p>
              <h2
                style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}
                className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
              >
                {JOURNEY_INFO.heading}
              </h2>

              <div className="mt-8 rounded-2xl border border-[#484E54] bg-gradient-to-br from-[#1C2024] to-[#15191D] p-7 shadow-xl">
                <p className="font-display text-6xl font-bold leading-none tabular-nums text-[#E8EAEC] sm:text-7xl">
                  {JOURNEY_INFO.years}
                </p>
                <p className="mt-3 text-sm font-medium text-[#AFB5BB]">
                  {JOURNEY_INFO.yearsSubtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-[#484E54]/60 rounded-2xl border border-[#484E54] bg-[#292E33] shadow-lg">
                {JOURNEY_INFO.focusAreas.map((area) => (
                  <li
                    key={area.index}
                    className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#AFB5BB]">
                        {area.index}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#E8EAEC]">
                        {area.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#AFB5BB] sm:max-w-xs sm:text-right sm:text-sm">
                      {area.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
