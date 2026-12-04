import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/personal';

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[#484E54]/60 bg-[#1C2024] py-20 text-[#E8EAEC] sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#484E54]/60 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              ACADEMIC BACKGROUND
            </p>
            <h2
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}
              className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC]"
            >
              EDUCATION.
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#AFB5BB]">
            <GraduationCap className="h-4 w-4 text-[#E8EAEC]" aria-hidden="true" />
            <span>COMPUTER SCIENCE · CYBER SECURITY</span>
          </div>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu) => (
            <li
              key={edu.index}
              className="flex flex-col justify-between rounded-2xl border border-[#484E54] bg-[#292E33] p-6 shadow-md transition-colors hover:border-[#AFB5BB]/80"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#AFB5BB]">
                    {edu.index}
                  </span>
                  <span className="text-xs font-medium text-[#858D95]">
                    {edu.stage}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#E8EAEC]">
                  {edu.institution}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#AFB5BB]">{edu.program}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
