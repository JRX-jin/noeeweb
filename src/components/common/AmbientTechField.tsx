/**
 * Global ambient tech layers: neutral grid, soft vignette, parallax. Matches site-canvas.
 */
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function AmbientTechField() {
  const location = useLocation();
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const parallaxX = useSpring(mx, { stiffness: 28, damping: 22, mass: 0.4 });
  const parallaxY = useSpring(my, { stiffness: 28, damping: 22, mass: 0.4 });
  const shiftX = useTransform(parallaxX, [0, 1], [-22, 22]);
  const shiftY = useTransform(parallaxY, [0, 1], [-16, 16]);
  const shiftXSlow = useTransform(parallaxX, [0, 1], [-10, 10]);
  const shiftYSlow = useTransform(parallaxY, [0, 1], [-8, 8]);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / Math.max(window.innerWidth, 1));
      my.set(e.clientY / Math.max(window.innerHeight, 1));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduceMotion, mx, my]);

  const parallaxStyle = reduceMotion ? undefined : { x: shiftX, y: shiftY };
  const parallaxStyleSlow = reduceMotion ? undefined : { x: shiftXSlow, y: shiftYSlow };

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
        }
        className="absolute inset-0"
      >
        <div className="ambient-vignette absolute inset-0" />

        <motion.div style={parallaxStyle} className="ambient-field-animated absolute -left-[12%] -top-[10%] h-[120%] w-[124%]">
          <div className="ambient-diagonals absolute inset-0 opacity-[0.45]" />
        </motion.div>

        <motion.div
          style={parallaxStyleSlow}
          className="ambient-field-animated absolute -left-[8%] -top-[6%] h-[112%] w-[116%] mix-blend-multiply"
        >
          <div className="ambient-grid-fine absolute inset-0 opacity-[0.28]" />
        </motion.div>

        <motion.div
          style={parallaxStyleSlow}
          className="ambient-field-animated absolute -left-[6%] -top-[4%] h-[108%] w-[112%]"
        >
          <div className="ambient-grid absolute inset-0 opacity-[0.22]" />
        </motion.div>

        <div className="ambient-scan ambient-field-animated pointer-events-none absolute inset-0 opacity-[0.09]" />
      </motion.div>
    </div>
  );
}
