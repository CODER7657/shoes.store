import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ShoeSequenceViewer from './ShoeSequenceViewer';
import AnimatedText, { FadeUp } from './AnimatedText';
import BlurText from './BlurText';
import { PRODUCT } from '../data/mockData';

import SplashCursor from './SplashCursor';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9]);

  return (
    <motion.section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#e4e4e4]"
      style={{ opacity, scale }}
    >
      {/* React Bits Fluid Background */}
      <div className="absolute inset-0 pointer-events-auto">
        <SplashCursor BACK_COLOR={{ r: 0.89, g: 0.89, b: 0.89 }} />
      </div>
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Accent light beam */}
      <motion.div
        className="absolute top-0 right-[20%] w-[500px] h-[800px] pointer-events-none"
        style={{ y: bgY }}
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(196,166,97,0.04) 0%, transparent 100%)',
            transform: 'rotate(-15deg)',
            filter: 'blur(80px)',
          }}
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-start">
          {/* Left — copy */}
          <div className="space-y-8 lg:pr-8">
            {/* Label */}
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-vault-gold" />
                <span className="label-swiss text-vault-gold">
                  {PRODUCT.releaseDate} — Exclusive Drop
                </span>
              </div>
            </FadeUp>

            {/* Headline */}
            <AnimatedText
              text={PRODUCT.name}
              as="h1"
              className="text-display-xl text-obsidian-950 mb-6"
              delay={0.2}
              staggerSpeed={0.04}
            />

            {/* Subtitle via React Bits BlurText */}
            <div className="mb-2">
              <BlurText
                text={`"${PRODUCT.subtitle}"`}
                delay={50}
                animateBy="words"
                direction="top"
                className="text-display-md text-vault-gold-light font-light tracking-wide"
              />
            </div>

            {/* Description */}
            <FadeUp delay={0.6}>
              <p className="text-body-lg text-obsidian-800/80 max-w-md leading-relaxed">
                {PRODUCT.description}
              </p>
            </FadeUp>

            {/* Price + CTA */}
            <FadeUp delay={0.7}>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="label-swiss text-obsidian-900/50 mb-1">Price</p>
                  <p className="text-3xl font-bold text-obsidian-950 tracking-tight">
                    {PRODUCT.price}
                  </p>
                </div>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow:
                      '0 0 40px rgba(196,166,97,0.2), 0 0 80px rgba(196,166,97,0.1)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-vault-gold text-obsidian-950 text-sm font-bold tracking-[0.15em] uppercase rounded-sm transition-all duration-300 shadow-elevation-2"
                >
                  Reserve Now
                </motion.button>
              </div>
            </FadeUp>

            {/* Meta info */}
            <FadeUp delay={0.8}>
              <div className="flex gap-10 pt-6 border-t border-obsidian-900/10">
                <div>
                  <p className="label-swiss text-obsidian-900/40 mb-1">Colorway</p>
                  <p className="text-sm text-obsidian-900/80">{PRODUCT.colorway}</p>
                </div>
                <div>
                  <p className="label-swiss text-obsidian-900/40 mb-1">SKU</p>
                  <p className="text-sm text-obsidian-900/80 font-mono">
                    {PRODUCT.sku}
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right — shoe viewer */}
          <FadeUp delay={0.3}>
            <ShoeSequenceViewer />
          </FadeUp>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="label-swiss text-obsidian-900/40">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-obsidian-900/20 to-transparent" />
      </motion.div>
    </motion.section>
  );
}
