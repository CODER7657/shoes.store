import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useAnimationFrame, useScroll } from 'framer-motion';

const FRAME_COUNT = 240;
const DIR = '/images/shoe-sequence/';

const getFramePath = (index: number) => {
  const pad = (index + 1).toString().padStart(3, '0');
  return `${DIR}ezgif-frame-${pad}.png`;
};

export default function ShoeSequenceViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);

  // Animation values
  const currentFrame = useMotionValue(0);
  const springFrame = useSpring(currentFrame, {
    stiffness: 300,
    damping: 40,
    mass: 1,
  });

  // Convert the interpolated float to an integer frame index
  const frameIndex = useTransform(springFrame, (v) => {
    // Wrap around correctly (modulo math)
    let idx = Math.floor(v) % FRAME_COUNT;
    if (idx < 0) idx += FRAME_COUNT;
    return idx;
  });

  // Drag state
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const autoSpinVelocity = useRef(0.2); // frames per frame

  // 1. Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    // Preload all frames
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        setLoaded(loadedCount);
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // 2. Render Loop (Sync canvas with Framer Motion spring)
  useAnimationFrame(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Notice: Removed auto-spin logic to tie it purely to drag and scroll

    const idx = frameIndex.get();
    const img = imagesRef.current[idx];

    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== canvas.clientWidth * dpr || canvas.height !== canvas.clientHeight * dpr) {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.scale(dpr, dpr);
    }

    if (img && img.complete) {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      // Make shoe bigger
      const scaleCanvas = Math.min(canvas.clientWidth / img.width, canvas.clientHeight / img.height) * 1.35;
      const x = (canvas.clientWidth - img.width * scaleCanvas) / 2;
      const y = (canvas.clientHeight - img.height * scaleCanvas) / 2;

      ctx.drawImage(img, x, y, img.width * scaleCanvas, img.height * scaleCanvas);
    }
  });

  // 3. Drag Interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    lastX.current = e.clientX;
    currentFrame.stop();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastX.current;
    lastX.current = e.clientX;

    currentFrame.set(currentFrame.get() - deltaX * 0.4);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  // 4. Scroll Interaction
  const { scrollYProgress } = useScroll();
  
  // Tie scroll progress to shoe rotation (0 to 1 scroll maps to 0 to full frames spin)
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (latest: number) => {
      if (!isDragging.current) {
         // Faster rotation on scroll
         currentFrame.set(latest * FRAME_COUNT * 4);
      }
    });
    return () => unsub();
  }, [scrollYProgress, currentFrame]);

  return (
    <div className="relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center select-none touch-none">
      
      {/* Floor shadow glow */}
      <motion.div
        className="absolute w-[70%] h-[30%] bottom-10 rounded-full opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.5) 0%, transparent 70%)',
          filter: 'blur(30px)',
          mixBlendMode: 'multiply',
        }}
      />

      {/* Multiplying the canvas allows the white/grey background of the image to drop out over light backgrounds */}
      {/* The maskImage applies a soft fade around the edges to hide any dark corners (vignetting) from the 3D renders */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain cursor-grab active:cursor-grabbing z-10 mix-blend-multiply"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 68%)',
          maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 68%)',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />

      {/* Loading state indicator */}
      {loaded < FRAME_COUNT && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-vault-gold/60 z-0">
          Loading HD textures... {Math.floor((loaded / FRAME_COUNT) * 100)}%
        </div>
      )}
    </div>
  );
}
