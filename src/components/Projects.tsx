import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Coffee, Landmark, LineChart } from 'lucide-react';
import { PROJECTS_LIST, type ProjectItem } from '../data/projects';

function ProjectDeviceMockup({ project }: { project: ProjectItem }) {
  if (project.mockupTheme === 'heritage') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
        {/* Desktop Browser Mockup */}
        <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#484E54] bg-[#1C2024] shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-[#484E54]/60 bg-[#15191D] px-3 py-2">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
            </div>
            <span className="min-w-0 truncate font-mono text-[10px] text-[#858D95]">
              heritage-three-indol.vercel.app
            </span>
            <Landmark className="h-3 w-3 shrink-0 text-[#E8EAEC]" aria-hidden="true" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-2.5 p-3.5">
            <div className="col-span-8 flex flex-col justify-between">
              <div>
                <p className="text-[9px] font-semibold tracking-wider text-[#AFB5BB]">
                  CURATED COLLECTIONS
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#E8EAEC]">
                  Heritage Antiques
                </p>
                <p className="mt-1 text-[10px] leading-snug text-[#858D95]">
                  Shortlists, inquiries, orders &amp; admin dashboard.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded border border-[#484E54]/70 bg-[#15191D] px-2 py-1.5">
                  <p className="text-[9px] text-[#858D95]">Catalog</p>
                  <p className="text-[10px] font-semibold text-[#E8EAEC]">Collections</p>
                </div>
                <div className="rounded border border-[#484E54] bg-[#30353A] px-2 py-1.5">
                  <p className="text-[9px] text-[#AFB5BB]">Workflow</p>
                  <p className="text-[10px] font-semibold text-[#E8EAEC]">Orders</p>
                </div>
              </div>
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded-lg border border-[#484E54]/70 bg-gradient-to-b from-[#30353A] to-[#15191D] p-2.5">
              <div className="flex flex-1 items-center justify-center rounded border border-[#484E54]/60 bg-[#24282C]">
                <Landmark className="h-6 w-6 text-[#E8EAEC]" aria-hidden="true" />
              </div>
              <div className="mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-[#484E54]" />
                <div className="h-1 w-2/3 rounded bg-[#AFB5BB]/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupTheme === 'finance') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
        <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#484E54] bg-[#1C2024] shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-[#484E54]/60 bg-[#15191D] px-3 py-2">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
              <span className="h-2 w-2 rounded-full bg-[#484E54]" />
            </div>
            <span className="min-w-0 truncate font-mono text-[10px] text-[#858D95]">
              financeoo.netlify.app
            </span>
            <LineChart className="h-3 w-3 shrink-0 text-[#E8EAEC]" aria-hidden="true" />
          </div>
          <div className="flex flex-1 flex-col justify-between p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[9px] font-semibold tracking-wider text-[#AFB5BB]">
                  FINANCE WEB PROJECT
                </p>
                <p className="font-display text-sm font-bold text-[#E8EAEC]">Financeoo</p>
              </div>
              <div className="shrink-0 rounded border border-[#484E54] bg-[#30353A] px-2 py-0.5 text-[10px] font-semibold text-[#E8EAEC]">
                Modern UI
              </div>
            </div>
            <div className="flex h-24 items-end gap-1.5 rounded-lg border border-[#484E54]/70 bg-[#15191D] p-2.5">
              {[38, 62, 48, 82, 68, 94, 76].map((heightPct, idx) => (
                <div
                  key={idx}
                  style={{ height: `${heightPct}%` }}
                  className={`flex-1 rounded-t ${
                    idx === 5 ? 'bg-[#E8EAEC]' : 'bg-[#858D95]/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-[#484E54]/80 bg-[#15191D] p-4">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#484E54] bg-[#1C2024] shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[#484E54]/60 bg-[#15191D] px-3 py-2">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#484E54]" />
            <span className="h-2 w-2 rounded-full bg-[#484E54]" />
            <span className="h-2 w-2 rounded-full bg-[#484E54]" />
          </div>
          <span className="min-w-0 truncate font-mono text-[10px] text-[#858D95]">
            zalncoffeeshop.netlify.app
          </span>
          <Coffee className="h-3 w-3 shrink-0 text-[#E8EAEC]" aria-hidden="true" />
        </div>
        <div className="grid flex-1 grid-cols-12 gap-2.5 p-3.5">
          <div className="col-span-8 flex flex-col justify-between">
            <div>
              <p className="text-[9px] font-semibold tracking-wider text-[#AFB5BB]">
                DIGITAL PRESENCE
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#E8EAEC]">
                Zal &amp; Co. Coffee Shop
              </p>
              <p className="mt-1 text-[10px] leading-snug text-[#858D95]">
                Editorial menu layout and responsive coffeehouse storytelling.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="rounded bg-[#E8EAEC] px-2.5 py-1 text-[10px] font-semibold text-[#15191D]">
                Menu
              </span>
              <span className="rounded border border-[#484E54] px-2.5 py-1 text-[10px] text-[#E8EAEC]">
                Visit
              </span>
            </div>
          </div>
          <div className="col-span-4 flex flex-col items-center justify-center rounded-lg border border-[#484E54]/70 bg-[#24282C] p-2.5">
            <Coffee className="h-7 w-7 text-[#E8EAEC]" aria-hidden="true" />
            <div className="mt-2.5 h-1 w-8 rounded bg-[#858D95]/60" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 4, y: px * 4 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <article
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col justify-between rounded-2xl border border-[#484E54] bg-gradient-to-b from-[#292E33] to-[#1C2024] p-6 shadow-xl transition-colors hover:border-[#AFB5BB]/80 sm:p-7"
    >
      <div>
        {/* Quiet unboxed metadata header */}
        <div className="mb-4 flex items-center justify-between gap-2 text-[11px] font-medium text-[#858D95]">
          <span className="font-mono tabular-nums text-[#AFB5BB]">
            PROJECT {project.number} · {project.category}
          </span>
          <span className="shrink-0 whitespace-nowrap text-[10px] text-[#858D95]">
            Mockup
          </span>
        </div>

        <ProjectDeviceMockup project={project} />

        <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#E8EAEC]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#AFB5BB]">
          {project.description}
        </p>

        {/* Clean unboxed technology list with typographic separators */}
        <p className="mt-4 text-xs font-medium leading-relaxed text-[#E8EAEC]/90">
          {project.stack.join(' · ')}
        </p>
        {project.stackNote && (
          <p className="mt-1 text-[11px] text-[#858D95]">{project.stackNote}</p>
        )}
      </div>

      <div className="mt-6 border-t border-[#484E54]/60 pt-5">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#15191D] shadow-md transition-all hover:from-[#F2F4F6] hover:to-[#D5DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
        >
          <span>VIEW PROJECT</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-[#484E54]/60 bg-[#15191D] py-20 text-[#E8EAEC] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#484E54]/60 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              FEATURED PORTFOLIO
            </p>
            <h2
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
            >
              SELECTED WORK.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#AFB5BB]">
            Real projects. Practical development. Live experiences. Visuals below are styled interface mockups linking directly to live deployments.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PROJECTS_LIST.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
