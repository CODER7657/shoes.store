import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import AnimatedText, { FadeUp } from './AnimatedText';
import { FEATURES } from '../data/mockData';

// Material textures are securely loaded from mockData and mapped per-card

export default function BentoGrid() {
  return (
    <section id="craft" className="relative py-luxury bg-obsidian-950">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <FadeUp>
          <span className="label-swiss text-vault-gold flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-vault-gold" />
            Craftsmanship
          </span>
        </FadeUp>
        <AnimatedText
          text="Every Detail Engineered"
          as="h2"
          className="text-display-lg text-white"
          delay={0.1}
        />
        <FadeUp delay={0.2}>
          <p className="text-body-lg text-white/40 mt-4 max-w-lg">
            Six decades of innovation distilled into every stitch, every layer,
            every sole.
          </p>
        </FadeUp>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {FEATURES.map((feature, i) => (
            <BentoCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface BentoCardProps {
  readonly feature: (typeof FEATURES)[number];
  readonly index: number;
}

function BentoCard({ feature, index }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  /* Magnetic tilt effect */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    rotateX.set(-y * 8);
    rotateY.set(x * 8);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
        delay: index * 0.08,
      }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      className={`${feature.span} relative rounded-lg overflow-hidden group cursor-pointer border border-white/5`}
    >
      {/* High-fidelity Macro Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${feature.image})` }}
      />
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/95 via-obsidian-950/40 to-transparent" />
      {/* Interior glow on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(196,166,97,0.06), transparent 40%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col justify-end">
        <span className="label-swiss text-vault-gold/60 mb-2">
          {feature.subtitle}
        </span>
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-vault-gold-light transition-colors duration-300">
          {feature.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed max-w-xs group-hover:text-white/55 transition-colors duration-300">
          {feature.description}
        </p>
      </div>

      {/* Bottom edge light */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-vault-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
