import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Server,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/services';
import {
  INITIAL_GATE_STATE,
  completeGateEntry,
  findRelatedProjectForService,
  findServiceById,
  resolveGateActivate,
  resolveGateExit,
  resolveGateHoverEnter,
  resolveGateHoverLeave,
  type GateInteractionState,
} from '../lib/portfolio';

interface ServicesProps {
  onSelectServiceForContact?: (serviceTitle: string) => void;
}

interface GateBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

const SERVICE_ICONS: Record<string, typeof Code2> = {
  'full-stack-web': Layers,
  'custom-website': Globe,
  ecommerce: ShoppingBag,
  frontend: Code2,
  'backend-api': Server,
  'responsive-design': MonitorSmartphone,
  'redesign-optimization': Sparkles,
  'web-application': LayoutGrid,
  'flutter-mobile': Smartphone,
  'saas-application': Cpu,
};

const TONE_GLOW: Record<ServiceItem['accentTone'], string> = {
  silver: 'from-[#E8EAEC]/18 via-[#30363B]/45 to-[#15191D]',
  graphite: 'from-[#AEB4BA]/16 via-[#24282C]/55 to-[#15191D]',
  charcoal: 'from-[#858D95]/16 via-[#202428]/60 to-[#15191D]',
};

function ArchitecturalDoorLeaf({
  service,
  Icon,
  isOpen,
  isTouchDevice,
}: {
  service: ServiceItem;
  Icon: typeof Code2;
  isOpen: boolean;
  isTouchDevice: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="single-gate-door pointer-events-none relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[6px] border border-[#484E54]/85 bg-gradient-to-br from-[#343A40] via-[#262A2F] to-[#1A1E22] p-4 shadow-[inset_0_1px_0_rgba(232,234,236,0.16),inset_-2px_0_8px_rgba(12,15,18,0.6)]"
    >
      {/* Subtle Inner Architectural Panel Molding */}
      <div className="pointer-events-none absolute inset-2.5 rounded-[4px] border border-[#E8EAEC]/[0.06] bg-gradient-to-b from-[#E8EAEC]/[0.03] to-transparent" />

      {/* Subtle Vertical Graphite Milling Lines */}
      <div
        className="pointer-events-none absolute inset-y-4 left-5 right-7 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(232,234,236,0.06) 0px, rgba(232,234,236,0.06) 1px, transparent 1px, transparent 18px)',
        }}
      />

      {/* Realistic Machined Left Hinge Hardware (Pinned to Left Jamb Edge) */}
      <div className="pointer-events-none absolute inset-y-6 left-0 z-20 flex flex-col justify-between">
        {[0, 1, 2].map((hinge) => (
          <div
            key={hinge}
            className="flex items-center"
          >
            <div className="h-5 w-1.5 rounded-r-sm border-y border-r border-[#858D95]/60 bg-gradient-to-r from-[#5A626A] via-[#C3C9CF] to-[#3B4147] shadow-sm" />
          </div>
        ))}
      </div>

      {/* Realistic Brushed Metallic Door Handle on Right Edge */}
      <div className="pointer-events-none absolute right-2.5 top-1/2 z-20 flex -translate-y-1/2 flex-col items-end">
        {/* Escutcheon Backplate */}
        <div className="relative flex h-11 w-2.5 items-center justify-center rounded-sm border border-[#6E767E]/60 bg-gradient-to-b from-[#484E54] via-[#2B3036] to-[#191D21] shadow-md">
          {/* Horizontal Lever / Architectural Pull Handle */}
          <div className="absolute right-0.5 h-1.5 w-6 rounded-full border border-[#E8EAEC]/40 bg-gradient-to-b from-[#E8EAEC] via-[#AEB4BA] to-[#5B6269] shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#15191D]/80" />
        </div>
      </div>

      {/* Door Front Plaque Content (Smoothly dims as single door swings wide open) */}
      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between px-2 py-1.5 transition-all duration-200 ${
          isOpen ? 'opacity-15' : 'opacity-100'
        }`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="font-mono text-xs font-medium tabular-nums text-[#AEB4BA]">
            {service.number}
          </span>
          <Icon className="h-4 w-4 text-[#858D95]" />
        </div>

        <div className="my-auto pr-7 text-left">
          <p className="font-mono text-[9px] tracking-[0.22em] text-[#858D95]">
            {service.categoryLabel}
          </p>
          <h3 className="mt-2 font-display text-[17px] font-semibold leading-snug text-[#E8EAEC] [text-wrap:balance]">
            {service.title}
          </h3>
        </div>

        <div className="flex items-center justify-between border-t border-[#484E54]/45 pt-2.5">
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#858D95]">
            {isTouchDevice ? 'TAP TO OPEN' : 'HOVER TO OPEN'}
          </span>
          <ArrowRight className="h-3 w-3 text-[#858D95]" />
        </div>
      </div>
    </div>
  );
}

function GateEntryPortal({
  service,
  bounds,
  reducedMotion,
  onComplete,
}: {
  service: ServiceItem;
  bounds: GateBounds;
  reducedMotion: boolean;
  onComplete: () => void;
}) {
  const completedRef = useRef(false);
  const Icon = SERVICE_ICONS[service.id] ?? Code2;

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const timer = window.setTimeout(finishOnce, reducedMotion ? 190 : 760);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <motion.div
        data-testid="gate-entry-portal"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16 }}
        onAnimationComplete={finishOnce}
        className="fixed inset-0 z-50 bg-[#191D21]"
      />
    );
  }

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const startX = bounds.left + bounds.width / 2 - vw / 2;
  const startY = bounds.top + bounds.height / 2 - vh / 2;
  const passThroughScale =
    Math.max(vw / Math.max(bounds.width, 180), vh / Math.max(bounds.height, 260)) * 2.65;

  return (
    <div
      data-testid="gate-entry-portal"
      aria-hidden="true"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#15191D]"
      style={{ perspective: '1200px' }}
    >
      {/* Chamber Background Depth Illuminating as Camera Approaches Open Threshold */}
      <motion.div
        initial={{ opacity: 0.45 }}
        animate={{ opacity: [0.45, 0.9, 1] }}
        transition={{ duration: 0.72, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 50% 45%, rgba(64, 72, 80, 0.58) 0%, rgba(28, 32, 36, 0.96) 58%, #15191D 100%)',
        }}
      />

      {/* Physical Doorway Frame + Illuminated Aperture + Open Single Door Passing Around Viewer */}
      <motion.div
        initial={{
          x: startX,
          y: startY,
          scale: 1,
          opacity: 1,
        }}
        animate={{
          x: [startX, startX * 0.15, 0],
          y: [startY, startY * 0.15, 0],
          scale: [1, 1.65, passThroughScale],
          opacity: [1, 1, 0],
        }}
        transition={{
          duration: 0.72,
          times: [0, 0.52, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={finishOnce}
        style={{
          width: bounds.width,
          height: bounds.height,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex flex-col rounded-t-xl rounded-b-lg border-[3px] border-[#9AA2AA] bg-[#191D21] p-2 shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_48px_rgba(232,234,236,0.12)]"
      >
        {/* Illuminated Depth Corridor Inside Doorway */}
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[6px] border border-[#E8EAEC]/25 bg-gradient-to-b ${TONE_GLOW[service.accentTone]}`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(232, 234, 236, 0.24) 0%, rgba(58, 65, 72, 0.32) 48%, transparent 82%)',
            }}
          />
          <div className="pointer-events-none absolute inset-4 rounded border border-[#E8EAEC]/22" />
          <div className="pointer-events-none absolute inset-9 rounded border border-[#E8EAEC]/12" />
          <span className="relative z-10 font-mono text-xs font-semibold tracking-[0.28em] text-[#E8EAEC]/85">
            {service.number}
          </span>
        </div>

        {/* Wide-Open Single Architectural Door Leaf Swinging Past Left Edge */}
        <motion.div
          initial={{ rotateY: -84 }}
          animate={{ rotateY: -106 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="pointer-events-none absolute inset-2 z-20"
        >
          <ArchitecturalDoorLeaf
            service={service}
            Icon={Icon}
            isOpen={true}
            isTouchDevice={false}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function EditorialServiceArchitectureVisual({
  serviceNumber,
  Icon,
}: {
  serviceNumber: string;
  Icon: typeof Code2;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#484E54]/60 bg-gradient-to-br from-[#24282C]/90 via-[#202428] to-[#191D21] p-6 sm:min-h-[290px]"
    >
      {/* Subtle Orthogonal Engineering Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(174,180,186,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(174,180,186,0.16) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Concentric Rotating Monochromatic Wireframe Geometry */}
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
        <div className="animate-architectural-orbit absolute inset-0 rounded-full border border-dashed border-[#484E54]/90" />
        <div className="animate-architectural-orbit-reverse absolute inset-5 rounded-full border border-[#AEB4BA]/30" />
        <div className="absolute inset-10 rotate-45 rounded-lg border border-[#484E54]/80 bg-[#24282C]/70 shadow-inner" />

        {/* Central Machined Graphite Core */}
        <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-lg border border-[#AEB4BA]/45 bg-gradient-to-br from-[#30363B] via-[#24282C] to-[#191D21] shadow-2xl">
          <Icon className="h-6 w-6 text-[#E8EAEC]" />
          <span className="mt-1.5 font-mono text-[10px] tracking-[0.22em] tabular-nums text-[#AEB4BA]">
            {serviceNumber}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Services(_props: ServicesProps) {
  const [gateState, setGateState] = useState<GateInteractionState>(INITIAL_GATE_STATE);
  const [entryBounds, setEntryBounds] = useState<GateBounds | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const lastPointerTypeRef = useRef<string>('');
  const suppressHoverUntilRef = useRef<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeService = findServiceById(gateState.enteredGateId);
  const relatedProject = findRelatedProjectForService(activeService);

  useEffect(() => {
    const hoverNoneQuery = window.matchMedia('(hover: none)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsTouchDevice(hoverNoneQuery.matches);
    setReducedMotion(motionQuery.matches);

    const onHoverChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    hoverNoneQuery.addEventListener('change', onHoverChange);
    motionQuery.addEventListener('change', onMotionChange);
    return () => {
      hoverNoneQuery.removeEventListener('change', onHoverChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (gateState.entryPhase === 'idle') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleBackToServices();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [gateState.entryPhase]);

  const handleBackToServices = () => {
    lastPointerTypeRef.current = '';
    suppressHoverUntilRef.current = Date.now() + 450;
    setEntryBounds(null);
    setGateState(resolveGateExit());
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const ActiveIcon = activeService ? SERVICE_ICONS[activeService.id] ?? Code2 : Code2;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="border-b border-[#484E54]/60 bg-gradient-to-b from-[#1C2024] to-[#24282C] py-20 text-[#E8EAEC] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#484E54]/60 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#AFB5BB]">
              MAGIC HAPPENS BEHIND THE DOORS.
            </p>
            <h2
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}
              className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
            >
              LET&apos;S OPEN NEW POSSIBILITIES.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#AFB5BB]">
            {isTouchDevice
              ? 'Tap any gate to swing open its architectural door, then tap again to step inside.'
              : 'Hover any gate to swing open its single architectural door, then click the opened doorway to enter.'}
          </p>
        </div>

        {/* 10 Single-Door Architectural Service Gates */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES_LIST.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Code2;
            const isOpen =
              gateState.openGateId === service.id || gateState.enteredGateId === service.id;

            return (
              <button
                key={service.id}
                type="button"
                data-testid={`service-gate-${service.id}`}
                data-open={isOpen ? 'true' : 'false'}
                onPointerEnter={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                  if (Date.now() < suppressHoverUntilRef.current) return;
                  setGateState((prev) => resolveGateHoverEnter(prev, service.id, e.pointerType));
                }}
                onPointerMove={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                  if (e.pointerType === 'touch' || Date.now() < suppressHoverUntilRef.current) return;
                  setGateState((prev) =>
                    prev.openGateId === service.id
                      ? prev
                      : resolveGateHoverEnter(prev, service.id, e.pointerType),
                  );
                }}
                onPointerLeave={(e) => {
                  setGateState((prev) => resolveGateHoverLeave(prev, service.id, e.pointerType));
                }}
                onPointerDown={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                }}
                onClick={(e) => {
                  const pointerType =
                    lastPointerTypeRef.current || (isTouchDevice ? 'touch' : 'mouse');
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nextState = resolveGateActivate(gateState, service.id, pointerType);
                  if (nextState.entryPhase === 'entering') {
                    setEntryBounds({
                      left: rect.left,
                      top: rect.top,
                      width: rect.width,
                      height: rect.height,
                    });
                  }
                  setGateState(nextState);
                }}
                aria-expanded={isOpen}
                aria-label={`${service.number}. ${service.title} — ${
                  isOpen ? 'Enter service doorway' : 'Hover or tap to open architectural door'
                }`}
                className="door-perspective group relative flex min-h-[312px] w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EAEC]"
              >
                {/* Architectural Outer Doorway Frame */}
                <div
                  className={`relative flex h-full w-full flex-col rounded-t-xl rounded-b-lg border bg-[#15191D] p-2 shadow-[0_22px_45px_-20px_rgba(10,12,16,0.9)] transition-colors duration-300 ${
                    isOpen ? 'border-[#AEB4BA]/85' : 'border-[#484E54]'
                  }`}
                >
                  {/* Threshold Chamber Revealed Inside When Single Door Swings Outward */}
                  <div
                    className={`relative flex h-full w-full flex-col justify-between overflow-visible rounded-[6px] bg-gradient-to-b ${TONE_GLOW[service.accentTone]} p-4 text-left shadow-[inset_0_12px_28px_rgba(10,12,16,0.85)]`}
                  >
                    {/* Subtle Interior Depth Illumination */}
                    <div
                      aria-hidden="true"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 40%, rgba(232, 234, 236, 0.14) 0%, rgba(48, 54, 59, 0.25) 48%, transparent 80%)',
                      }}
                      className={`pointer-events-none absolute inset-0 rounded-[6px] transition-opacity duration-500 ${
                        isOpen ? 'opacity-100' : 'opacity-15'
                      }`}
                    />

                    {/* Threshold Interior Preview & ENTER Cue (Offset Clear of Open Left Door Edge) */}
                    <div
                      className={`relative z-0 flex h-full w-full flex-col justify-between pl-7 pr-1.5 transition-all duration-300 ${
                        isOpen ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium tracking-[0.2em] tabular-nums text-[#AEB4BA]">
                          {service.number}
                        </span>
                        <Icon className="h-3.5 w-3.5 text-[#AEB4BA]" />
                      </div>

                      <div className="my-auto py-2">
                        <p className="font-display text-[14px] font-semibold leading-snug text-[#E8EAEC]">
                          {service.title}
                        </p>
                        <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-[#AEB4BA]">
                          {service.shortLine}
                        </p>
                      </div>

                      <div className="flex justify-center pt-1">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E8EAEC]/25 bg-[#30363B]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#E8EAEC] shadow-md">
                          <span>ENTER</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* ONE Full-Height Single Architectural Door (Left-Hinged, Outward Swing) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <ArchitecturalDoorLeaf
                        service={service}
                        Icon={Icon}
                        isOpen={isOpen}
                        isTouchDevice={isTouchDevice}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage 2-4: Realistic Cinematic Doorway Approach & Pass-Through Sequence */}
      {gateState.entryPhase === 'entering' && activeService && entryBounds && (
        <GateEntryPortal
          service={activeService}
          bounds={entryBounds}
          reducedMotion={reducedMotion}
          onComplete={() => setGateState((prev) => completeGateEntry(prev, activeService.id))}
        />
      )}

      {/* Stage 5: Full-Width Editorial Service Interior */}
      {gateState.entryPhase === 'interior' && activeService && (
        <div
          key={activeService.id}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-interior-title"
          data-testid="service-interior-view"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 72% 18%, rgba(48, 54, 59, 0.55) 0%, rgba(36, 40, 44, 0.9) 48%, rgba(25, 29, 33, 0.99) 100%)',
            backgroundColor: '#191D21',
          }}
          className="fixed inset-0 z-[60] overflow-y-auto text-[#E8EAEC]"
        >
          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1240px] flex-col justify-between px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="animate-interior-reveal flex flex-col">
              {/* 1. HEADER AREA — Number Left, Category Label, Subtle Indicator Right (No Top Back Button) */}
              <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#484E54]/55 pb-5">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold tracking-[0.24em] tabular-nums text-[#E8EAEC]">
                    {activeService.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#484E54]" />
                  <span className="font-mono text-xs tracking-[0.22em] text-[#AEB4BA]">
                    {activeService.categoryLabel}
                  </span>
                </div>
                <span className="font-mono text-[11px] tracking-[0.24em] tabular-nums text-[#858D95]">
                  SERVICE {activeService.number} / {SERVICES_LIST.length.toString().padStart(2, '0')}
                </span>
              </header>

              {/* 2. HERO AREA — Asymmetrical Editorial Split */}
              <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <h2
                    id="service-interior-title"
                    style={{ fontSize: 'clamp(2.35rem, 4.7vw, 4.1rem)' }}
                    className="font-display font-bold leading-[1.03] tracking-tight text-[#E8EAEC] [text-wrap:balance]"
                  >
                    {activeService.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AEB4BA] sm:text-lg">
                    {activeService.shortLine}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <EditorialServiceArchitectureVisual
                    serviceNumber={activeService.number}
                    Icon={ActiveIcon}
                  />
                </div>
              </div>

              {/* 3. TECHNOLOGIES SECTION — Individual Horizontal Graphite Architectural Tags */}
              <section aria-labelledby="interior-tech-heading" className="mt-12 border-t border-[#484E54]/45 pt-8">
                <h3
                  id="interior-tech-heading"
                  className="font-mono text-xs font-semibold tracking-[0.24em] text-[#AEB4BA]"
                >
                  TECHNOLOGIES &amp; ARCHITECTURE
                </h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {activeService.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="rounded-md border border-[#484E54]/85 bg-[#202428] px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-[#E8EAEC] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AEB4BA] hover:bg-[#30363B] sm:text-sm"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. FEATURES & SERVICES — Full-Width Two-Column Editorial Grid */}
              <section aria-labelledby="interior-features-heading" className="mt-12 border-t border-[#484E54]/45 pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3
                    id="interior-features-heading"
                    className="font-mono text-xs font-semibold tracking-[0.24em] text-[#AEB4BA]"
                  >
                    FEATURES &amp; SERVICES
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#858D95]">
                    CORE DELIVERABLES
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {activeService.features.map((feature) => (
                    <div
                      key={feature.index}
                      className="group rounded-lg border border-[#484E54]/60 bg-[#202428]/85 p-6 transition-colors duration-200 hover:border-[#AEB4BA]/70 hover:bg-[#24282C]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tracking-[0.22em] tabular-nums text-[#AEB4BA]">
                          {feature.index}
                        </span>
                        <span aria-hidden="true" className="h-px w-6 bg-[#484E54] transition-colors group-hover:bg-[#AEB4BA]" />
                      </div>
                      <h4 className="mt-3 font-display text-lg font-semibold tracking-tight text-[#E8EAEC]">
                        {feature.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#AEB4BA]">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. RELEVANT PROJECT — Dedicated Full-Width Balanced Band */}
              {relatedProject && (
                <section aria-labelledby="interior-project-heading" className="mt-12 border-t border-[#484E54]/45 pt-8">
                  <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#484E54]/75 bg-gradient-to-r from-[#202428] via-[#24282C] to-[#292E33] p-6 sm:p-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p
                        id="interior-project-heading"
                        className="font-mono text-xs font-semibold tracking-[0.24em] text-[#AEB4BA]"
                      >
                        RELEVANT PROJECT
                      </p>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#E8EAEC] sm:text-3xl">
                          {relatedProject.title}
                        </h3>
                        <span className="font-mono text-xs tracking-[0.16em] text-[#858D95]">
                          {relatedProject.category}
                        </span>
                      </div>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#AEB4BA] sm:text-base">
                        {relatedProject.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-5 border-t border-[#484E54]/50 pt-5 lg:col-span-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      <div className="flex flex-wrap gap-2 lg:justify-end">
                        {relatedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#484E54]/75 bg-[#191D21]/85 px-3 py-1.5 font-mono text-xs text-[#E8EAEC]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={relatedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#AEB4BA]/55 bg-[#30363B] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#E8EAEC] transition-all duration-200 hover:border-[#E8EAEC] hover:bg-[#3B4147] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EAEC]"
                      >
                        <span>VIEW LIVE PROJECT</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* 6. FOOTER AREA — Single Horizontally Centered BACK TO SERVICES Button Only */}
            <footer className="mt-14 flex w-full justify-center border-t border-[#484E54]/45 pt-8 pb-2">
              <button
                type="button"
                onClick={handleBackToServices}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#484E54] bg-[#24282C]/95 px-8 py-3 text-xs font-semibold tracking-[0.2em] text-[#E8EAEC] shadow-lg transition-all duration-200 hover:border-[#AEB4BA] hover:bg-[#30363B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EAEC]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>BACK TO SERVICES</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
}
