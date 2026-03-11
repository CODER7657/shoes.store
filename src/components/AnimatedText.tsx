import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface AnimatedTextProps {
  readonly text: string;
  readonly className?: string;
  readonly as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  readonly delay?: number;
  readonly staggerSpeed?: number;
}

const container = (delay: number, stagger: number) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: delay,
      staggerChildren: stagger,
    },
  },
});

const child = {
  hidden: { opacity: 0, y: 30, rotateX: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 200,
      damping: 25,
    },
  },
};

export default function AnimatedText({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0,
  staggerSpeed = 0.03,
}: AnimatedTextProps) {
  const words = text.split(' ');

  return (
    <motion.div
      variants={container(delay, staggerSpeed)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={`overflow-hidden pb-4 -mb-4 ${className}`}
      style={{ perspective: 600 }}
    >
      <Tag className={className}>
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            variants={child}
            className="inline-block mr-[0.3em]"
            style={{ transformOrigin: 'bottom center' }}
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}

/* ─── Fade-up wrapper ─── */
interface FadeUpProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

export function FadeUp({ children, delay = 0, className = '' }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
