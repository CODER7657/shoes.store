import { useRef, useEffect, useCallback, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from 'framer-motion';

interface ShoeViewerProps {
  readonly imageSrc: string;
}

export default function ShoeViewer({ imageSrc }: ShoeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  /* Raw rotation from drag / auto-spin */
  const rawRotateY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);

  /* Springs with heavy damping for luxurious feel */
  const rotateY = useSpring(rawRotateY, {
    stiffness: 60,
    damping: 15,
    mass: 1.5,
  });
  const rotateX = useSpring(rawRotateX, {
    stiffness: 60,
    damping: 15,
    mass: 1.5,
  });

  /* Parallax shadow based on rotation */
  const shadowX = useTransform(rotateY, [-30, 30], [30, -30]);
  const shadowY = useTransform(rotateX, [-20, 20], [-15, 15]);
  const shadowBlur = useTransform(
    rotateY,
    [-30, 0, 30],
    [40, 60, 40],
  );

  /* Auto-spin idle animation */
  useEffect(() => {
    if (isDragging || isHovering) return;

    const controls = animate(rawRotateY, [rawRotateY.get(), rawRotateY.get() + 360], {
      duration: 20,
      repeat: Infinity,
      ease: 'linear',
    });

    return () => controls.stop();
  }, [isDragging, isHovering, rawRotateY]);

  /* Mouse drag handler */
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);
      rawRotateY.set(deltaX * 25);
      rawRotateX.set(-deltaY * 15);
    },
    [isDragging, rawRotateY, rawRotateX],
  );

  const handleMouseDown = useCallback(() => setIsDragging(true), []);
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    rawRotateX.set(0);
  }, [rawRotateX]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[600px] mx-auto cursor-grab active:cursor-grabbing select-none"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => {
        setIsDragging(false);
        setIsHovering(false);
        rawRotateX.set(0);
      }}
      onMouseEnter={() => setIsHovering(true)}
      style={{ perspective: 1200 }}
    >
      {/* Glow bloom behind shoe */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 60%, rgba(196,166,97,0.08) 0%, transparent 60%)',
          filter: 'blur(60px)',
          rotateY,
          rotateX,
        }}
      />

      {/* Shadow on ground */}
      <motion.div
        className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[70%] h-[15%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)',
          x: shadowX,
          y: shadowY,
          filter: `blur(${20}px)`,
        }}
      />

      {/* Main shoe image */}
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateY,
          rotateX,
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.img
          src={imageSrc}
          alt="Premium Sneaker"
          className="w-full h-full object-contain drop-shadow-2xl"
          draggable={false}
          style={{
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))',
          }}
          animate={
            !isDragging && !isHovering
              ? {
                  y: [0, -12, 0],
                }
              : {}
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Rim light ring */}
      <div className="absolute inset-0 rounded-full pointer-events-none opacity-20">
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'conic-gradient(from 180deg, transparent, rgba(255,255,255,0.05), transparent, rgba(196,166,97,0.08), transparent)',
          }}
        />
      </div>

      {/* Interaction hint */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 label-swiss text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDragging ? 0 : 1 }}
        transition={{ delay: 2 }}
      >
        Drag to rotate
      </motion.div>
    </div>
  );
}
