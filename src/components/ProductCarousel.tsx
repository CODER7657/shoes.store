import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeUp } from './AnimatedText';
import AnimatedText from './AnimatedText';
import { GALLERY_ITEMS, PRODUCT } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function ProductCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  // Premium custom momentum scroll for wheel events
  const targetScroll = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    let animationFrameId: number;

    const smoothScroll = () => {
      if (targetScroll.current !== null) {
        // Linear interpolation (Lerp) for buttery scrolling physics
        el.scrollLeft += (targetScroll.current - el.scrollLeft) * 0.08;

        if (Math.abs(targetScroll.current - el.scrollLeft) < 1) {
          el.scrollLeft = targetScroll.current;
          targetScroll.current = null;
        } else {
          animationFrameId = requestAnimationFrame(smoothScroll);
        }
      }
    };

    const handleWheel = (e: WheelEvent) => {
      // Ignore horizontal trackpad swipes — let native take over
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 1;

      // Trap vertical wheel to translate to horizontal
      if ((e.deltaY < 0 && !atStart) || (e.deltaY > 0 && !atEnd)) {
        e.preventDefault();

        if (targetScroll.current === null) {
          targetScroll.current = el.scrollLeft;
          animationFrameId = requestAnimationFrame(smoothScroll);
        }

        // Add momentum
        targetScroll.current += e.deltaY * 2.5;
        
        // Clamp bounds
        targetScroll.current = Math.max(
          0,
          Math.min(targetScroll.current, el.scrollWidth - el.clientWidth)
        );
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      el.removeEventListener('wheel', handleWheel);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="relative py-luxury bg-obsidian-950 overflow-hidden"
    >
      {/* Background accent */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{ y: parallaxY }}
      >
        <div
          className="absolute top-[20%] left-[10%] w-[600px] h-[600px]"
          style={{
            background:
              'radial-gradient(circle, rgba(196,166,97,0.03) 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
      </motion.div>

      {/* Header with Nav Arrows */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 flex items-end justify-between">
        <div>
          <FadeUp>
            <span className="label-swiss text-vault-gold flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-vault-gold" />
              The Collection
            </span>
          </FadeUp>
          <AnimatedText
            text="Curated Exclusives"
            as="h2"
            className="text-display-lg text-white"
            delay={0.1}
          />
          <FadeUp delay={0.2}>
            <p className="text-body-lg text-white/40 mt-4 max-w-lg">
              Each pair hand-selected from the most coveted releases in sneaker
              history.
            </p>
          </FadeUp>
        </div>

        {/* Desktop Navigation Arrows */}
        <FadeUp delay={0.4}>
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
                }
              }}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              ←
            </button>
            <button
              onClick={() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
                }
              }}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              →
            </button>
          </div>
        </FadeUp>
      </div>

      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 px-6 lg:px-12 scrollbar-hide cursor-grab active:cursor-grabbing"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {GALLERY_ITEMS.map((item, i) => (
            <CarouselCard key={item.id} item={item} index={i} />
          ))}

          {/* "View All" end card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="flex-shrink-0 w-[300px] md:w-[380px] h-[480px] rounded-lg rim-light flex flex-col items-center justify-center gap-4 cursor-pointer group"
            style={{
              background:
                'linear-gradient(135deg, rgba(196,166,97,0.04) 0%, rgba(10,10,12,0.95) 100%)',
            }}
          >
            <div className="w-16 h-16 rounded-full border border-vault-gold/30 flex items-center justify-center group-hover:border-vault-gold group-hover:bg-vault-gold/10 transition-all duration-300">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-vault-gold"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <span className="label-swiss text-vault-gold/60 group-hover:text-vault-gold transition-colors">
              View Full Collection
            </span>
          </motion.div>
        </div>
      </div>

      {/* Featured material showcase */}
      <FadeUp delay={0.3}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-20">
          <div className="relative rounded-xl rim-light overflow-hidden h-[300px] md:h-[400px]">
            <img
              src={PRODUCT.materialImage}
              alt="Material Details"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/80 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 lg:p-16">
              <div className="max-w-md">
                <span className="label-swiss text-vault-gold mb-4 block">
                  Material Science
                </span>
                <h3 className="text-display-md text-white mb-4">
                  Tactile Perfection
                </h3>
                <p className="text-body-lg text-white/50">
                  From buttery nubuck to mirror-finish patent leather — every
                  surface engineered for sensation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

interface CarouselCardProps {
  readonly item: (typeof GALLERY_ITEMS)[number];
  readonly index: number;
}

function CarouselCard({ item, index }: CarouselCardProps) {
  const { openProductModal } = useCart();
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
        delay: index * 0.1,
      }}
      onClick={() => openProductModal(item)}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="flex-shrink-0 w-[300px] md:w-[380px] rounded-lg rim-light overflow-hidden group cursor-pointer"
      style={{
        background:
          'linear-gradient(180deg, rgba(26,26,32,1) 0%, rgba(10,10,12,1) 100%)',
      }}
    >
      {/* Image area */}
      <div className="relative h-[300px] overflow-hidden bg-obsidian-900/50">
        {/* Background glow behind image */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(196,166,97,0.05) 0%, transparent 70%)`,
          }}
        />
        {/* Sneaker Image */}
        <div className="absolute inset-x-0 bottom-0 top-6 flex items-center justify-center p-4">
          <motion.img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-auto object-contain drop-shadow-2xl brightness-90 group-hover:brightness-110 transition-all duration-500 origin-bottom" 
            whileHover={{ scale: 1.08, rotate: -2 }}
          />
        </div>
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase bg-vault-gold/10 text-vault-gold border border-vault-gold/20 rounded-sm">
            {item.tag}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h4 className="text-base font-semibold text-white mb-1 group-hover:text-vault-gold-light transition-colors duration-300">
          {item.name}
        </h4>
        <p className="text-sm text-white/40 mb-3">{item.colorway}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-white">{item.price}</span>
          <motion.span
            className="label-swiss text-vault-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ x: 4 }}
          >
            View →
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
