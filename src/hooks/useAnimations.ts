import { useRef, useCallback, type RefObject } from 'react';
import {
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  type MotionValue,
} from 'framer-motion';

/* ─── Magnetic Cursor Pull ─── */
export function useMagneticHover<T extends HTMLElement = HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = e.clientX - rect.left - rect.width / 2;
      const dy = e.clientY - rect.top - rect.height / 2;
      x.set(dx * strength);
      y.set(dy * strength);
    },
    [x, y, strength],
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
}

/* ─── Parallax on Scroll ─── */
export function useParallax(
  target: RefObject<HTMLElement | null>,
  distance = 100,
) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return y;
}

/* ─── Scroll-Triggered Scale ─── */
export function useScrollScale(
  target: RefObject<HTMLElement | null>,
  range: [number, number] = [0.85, 1],
) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], range);
  return scale;
}

/* ─── Rotation Drag ─── */
export function useRotationDrag() {
  const rotateY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const isAutoSpinning = useRef(true);
  const autoRotation = useMotionValue(0);

  const springRotateY = useSpring(rotateY, {
    stiffness: 60,
    damping: 15,
    mass: 1.5,
  });
  const springRotateX = useSpring(rotateX, {
    stiffness: 60,
    damping: 15,
    mass: 1.5,
  });

  const handleDrag = useCallback(
    (_: unknown, info: { delta: { x: number; y: number } }) => {
      isAutoSpinning.current = false;
      rotateY.set(rotateY.get() + info.delta.x * 0.5);
      rotateX.set(
        Math.max(-20, Math.min(20, rotateX.get() - info.delta.y * 0.3)),
      );
    },
    [rotateY, rotateX],
  );

  return {
    rotateY: springRotateY,
    rotateX: springRotateX,
    autoRotation,
    isAutoSpinning,
    handleDrag,
    rawRotateY: rotateY,
    rawRotateX: rotateX,
  };
}

/* ─── Scroll Progress ─── */
export function useGlobalScroll(): MotionValue<number> {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}
