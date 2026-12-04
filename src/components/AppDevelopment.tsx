import { useState } from 'react';
import { Code2, Layers, Smartphone } from 'lucide-react';
import { MOBILE_CAPABILITIES } from '../data/skills';
import { ThreeEmeraldPrism } from './ThreeEmeraldPrism';

export function AppDevelopment() {
  const [selectedId, setSelectedId] = useState<(typeof MOBILE_CAPABILITIES)[number]['id']>('flutter');
  const current =
    MOBILE_CAPABILITIES.find((item) => item.id === selectedId) ?? MOBILE_CAPABILITIES[0];

  return (
    <section
      id="app-development"
      className="border-b border-[#484E54]/60 bg-[#24282C] py-20 text-[#E8EAEC] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Capability Showcase Copy & Selector */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              MOBILE CAPABILITY SHOWCASE
            </p>
            <h2
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
            >
              BUILT FOR THE DIGITAL WORLD.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#AFB5BB] sm:text-base">
              Cross-platform mobile engineering skills focused on responsive layouts, structured state architecture, and crisp user interfaces.
            </p>

            {/* Interactive Technology Stack Selector */}
            <div className="mt-8 space-y-3">
              {MOBILE_CAPABILITIES.map((cap) => {
                const isSelected = cap.id === current.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setSelectedId(cap.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC] ${
                      isSelected
                        ? 'border-[#AFB5BB] bg-[#1C2024] text-[#E8EAEC] shadow-lg'
                        : 'border-[#484E54] bg-[#292E33] text-[#E8EAEC] hover:border-[#AFB5BB]/70'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#E8EAEC]' : 'text-[#AFB5BB]'
                        }`}
                      >
                        {cap.tech}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#E8EAEC]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#AFB5BB]">
                        {cap.summary}
                      </p>
                    </div>
                    <Smartphone
                      className={`mt-1 h-5 w-5 shrink-0 ${
                        isSelected ? 'text-[#E8EAEC]' : 'text-[#858D95]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Perspective Smartphone Frame + Non-Overlapping Floating Rail & Graphite Glass */}
          <div className="relative flex items-center justify-center py-6 lg:col-span-6 lg:justify-end">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-5">
              {/* Left Companion Rail: Smoked Graphite 3D Crystal + Floating Cards */}
              <div className="flex flex-col items-center gap-4 sm:items-end">
                <div className="hidden sm:block">
                  <ThreeEmeraldPrism />
                </div>

                <div className="hidden w-[196px] rounded-xl border border-[#484E54] bg-[#30353A] p-3.5 text-[#E8EAEC] shadow-xl sm:block">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E8EAEC]">
                    <Layers className="h-4 w-4 shrink-0 text-[#AFB5BB]" aria-hidden="true" />
                    <span>{current.tech} Architecture</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#AFB5BB]">Capability Preview</p>
                </div>

                <div className="hidden w-[196px] rounded-xl border border-[#484E54] bg-[#1C2024] p-3.5 text-[#E8EAEC] shadow-xl sm:block">
                  <p className="text-[10px] font-semibold tracking-wider text-[#AFB5BB]">
                    SKILL STACK
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#E8EAEC]">Flutter · Dart · XML</p>
                </div>
              </div>

              {/* Smartphone Device Mockup with subtle 3D angle */}
              <div
                style={{
                  transform: 'perspective(1100px) rotateY(-8deg) rotateX(3deg)',
                }}
                className="relative z-10 w-[264px] shrink-0 rounded-[36px] border-[6px] border-[#484E54] bg-[#15191D] p-4 text-[#E8EAEC] shadow-2xl"
              >
                {/* Speaker Notch */}
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#484E54]" />

                {/* App Screen Concept Preview */}
                <div className="rounded-2xl border border-[#484E54]/80 bg-[#1C2024] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-[#AFB5BB]">
                      {current.tech.toUpperCase()}
                    </span>
                    <Code2 className="h-3.5 w-3.5 text-[#E8EAEC]" aria-hidden="true" />
                  </div>

                  <p className="mt-3 font-display text-lg font-bold leading-tight text-[#E8EAEC]">
                    {current.previewScreenTitle}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#AFB5BB]">
                    {current.summary}
                  </p>

                  <div className="mt-5 space-y-2">
                    {current.previewMetrics.map((metric, idx) => (
                      <div
                        key={metric}
                        className="flex items-center justify-between rounded-lg border border-[#484E54]/70 bg-[#24282C] px-3 py-2 text-[11px]"
                      >
                        <span className="font-medium text-[#E8EAEC]">{metric}</span>
                        <span className="font-mono text-[10px] text-[#AFB5BB]">
                          0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Home Bar */}
                <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#484E54]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
