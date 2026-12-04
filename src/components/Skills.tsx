import { useState } from 'react';
import {
  Braces,
  Compass,
  Database,
  Layers,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  CURRENTLY_EXPLORING,
  SKILL_FILTER_TABS,
  type SkillCategoryId,
  type SkillGroup,
} from '../data/skills';
import { filterSkillGroups } from '../lib/portfolio';

const GROUP_ICONS: Record<SkillGroup['id'], typeof Braces> = {
  languages: Braces,
  frontend: Layers,
  backend: Server,
  databases: Database,
  mobile: Smartphone,
  tools: Wrench,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const visibleGroups = filterSkillGroups(activeCategory);

  return (
    <section
      id="skills"
      className="border-b border-[#484E54]/60 bg-[#292E33] py-20 text-[#E8EAEC] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#484E54]/60 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              TECHNICAL STACK
            </p>
            <h2
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
            >
              TOOLS OF THE TRADE.
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#484E54] bg-[#1C2024] p-1"
          >
            {SKILL_FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC] ${
                    isSelected
                      ? 'bg-[#E8EAEC] text-[#15191D] shadow-xs'
                      : 'text-[#AFB5BB] hover:text-[#E8EAEC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Core Skill Groups */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-[#484E54] bg-[#24282C] p-6 shadow-md transition-colors hover:border-[#AFB5BB]/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#484E54]/60 pb-4">
                    <h3 className="font-display text-lg font-bold text-[#E8EAEC]">
                      {group.title}
                    </h3>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#484E54] bg-[#30353A] text-[#E8EAEC]">
                      <Icon className="h-4 w-4 text-[#E8EAEC]" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center gap-2 text-sm font-medium text-[#E8EAEC]"
                      >
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-[#858D95]" aria-hidden="true" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Separate Currently Exploring Band */}
        <div className="mt-12 rounded-2xl border border-[#484E54] bg-gradient-to-br from-[#1C2024] to-[#15191D] p-6 text-[#E8EAEC] shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#484E54] bg-[#30353A] text-[#E8EAEC]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#AFB5BB]">
                  CONTINUOUS LEARNING
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#E8EAEC]">
                  Currently Exploring
                </h3>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
              {CURRENTLY_EXPLORING.map((topic) => (
                <li
                  key={topic}
                  className="text-sm font-medium text-[#E8EAEC]/90"
                >
                  <span aria-hidden="true" className="mr-2 text-[#858D95]">
                    /
                  </span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
