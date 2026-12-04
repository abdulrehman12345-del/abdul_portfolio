import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/personal';
import { MascotLogo } from './MascotLogo';

export function LoadingSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#15191D] px-6 text-[#E8EAEC]"
          aria-label="Portfolio loading intro"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <MascotLogo size="xl" className="border-2 border-[#484E54] shadow-xl" />
            <p className="font-display text-lg font-semibold tracking-tight text-[#E8EAEC]">
              {PERSONAL_INFO.name}
            </p>
            <p className="text-xs font-medium tracking-[0.18em] text-[#AFB5BB]">
              {PERSONAL_INFO.headline}
            </p>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-2 text-xs font-medium text-[#858D95] underline underline-offset-4 transition-colors hover:text-[#E8EAEC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EAEC]"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
