import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Linkedin, Menu, X } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/social-links';
import { MascotLogo } from './MascotLogo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Web Development', href: '#services' },
  { id: 'app-development', label: 'App Development', href: '#app-development' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 3.5, y: px * 2.5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), padding 0.25s ease',
        }}
        className={`nav-3d-shell mx-auto max-w-[1200px] rounded-2xl border border-[#484E54]/85 bg-gradient-to-b from-[#30353A]/92 via-[#292E33]/92 to-[#1C2024]/95 backdrop-blur-md transition-all duration-200 ${
          scrolled ? 'px-4 py-2 sm:px-5' : 'px-4 py-2.5 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: Mascot Logo + ABDUL REHMAN */}
          <a
            href="#home"
            onClick={() => setActiveId('home')}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EAEC]"
          >
            <MascotLogo size="sm" decorative />
            <span className="font-display text-sm font-bold tracking-[0.06em] text-[#E8EAEC]">
              ABDUL REHMAN
            </span>
          </a>

          {/* Zone 2: Interactive 3D Navigation Links with sliding underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200 hover:bg-[#3B4147]/55 hover:text-[#E8EAEC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC] ${
                    isActive ? 'text-[#E8EAEC]' : 'text-[#AFB5BB]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#858D95] via-[#E8EAEC] to-[#858D95]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: LinkedIn icon + Let's Talk primary CTA */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={CONTACT_DETAILS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abdul Rehman Faisal on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#484E54] bg-[#24282C]/90 text-[#E8EAEC] shadow-inner transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFB5BB] hover:bg-[#3B4147] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={() => setActiveId('contact')}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E8EAEC]/30 bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2 text-xs font-semibold text-[#15191D] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-[#F2F4F6] hover:to-[#D5DAE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#484E54] bg-[#24282C]/90 text-[#E8EAEC] transition-colors hover:border-[#AFB5BB] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8EAEC]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Animated Dropdown Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[#484E54]/60 pt-3 mt-2.5 lg:hidden"
            >
              <ul className="flex flex-col gap-1 pb-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#3B4147]/70 text-[#E8EAEC]'
                            : 'text-[#AFB5BB] hover:bg-[#30353A] hover:text-[#E8EAEC]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-6 rounded-full bg-[#E8EAEC]" />
                        )}
                      </a>
                    </li>
                  );
                })}
                <li className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => {
                      setActiveId('contact');
                      setMobileOpen(false);
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#E8EAEC] to-[#C8CED4] px-4 py-2.5 text-sm font-semibold text-[#15191D]"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
