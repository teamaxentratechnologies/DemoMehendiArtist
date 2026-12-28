import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const smoothX = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.5 });
  const smoothY = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      smoothX.set(e.clientX);
      smoothY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor-label]') as HTMLElement | null;
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor-label'));
        setIsHovering(true);
        return;
      }

      const interactive = target.closest('a, button, input, select, textarea, [role="button"]');
      setCursorLabel(null);
      setIsHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [smoothX, smoothY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: cursorLabel ? 1 : isHovering ? 1.55 : 1,
        width: cursorLabel ? 76 : 28,
        height: cursorLabel ? 76 : 28,
        backgroundColor: cursorLabel
          ? 'rgba(27, 59, 43, 0.88)'
          : isHovering
          ? 'rgba(197, 162, 93, 0.14)'
          : 'rgba(197, 162, 93, 0)',
        borderColor: cursorLabel ? 'rgba(216, 191, 137, 0.9)' : 'rgba(197, 162, 93, 0.65)',
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full border flex items-center justify-center backdrop-blur-[1px]"
    >
      {cursorLabel && (
        <span className="text-[11px] font-medium tracking-wide text-[#FAF6EE] whitespace-nowrap">
          {cursorLabel}
        </span>
      )}
    </motion.div>
  );
};
