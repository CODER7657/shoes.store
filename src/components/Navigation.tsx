import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion';
import { useMagneticHover } from '../hooks/useAnimations';
import { NAV_LINKS } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { itemCount, openCart } = useCart();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 60);
  });

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled || mobileMenuOpen
          ? 'glass shadow-elevation-1'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-3 group z-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-8 h-8 border-2 border-vault-gold rounded-sm flex items-center justify-center">
            <span className="text-vault-gold text-xs font-black tracking-tighter">
              HH
            </span>
          </div>
          <span className="text-sm font-semibold tracking-[0.2em] uppercase text-white/90 group-hover:text-vault-gold transition-colors duration-300">
            HashHawks
          </span>
        </motion.a>

        {/* Nav links (Desktop) */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} href={link.href} label={link.label} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 md:gap-6 z-50">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openCart}
            aria-label="Open Shopping Cart"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-vault-gold text-[10px] font-bold text-obsidian-950">
                {itemCount}
              </span>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block px-6 py-2.5 bg-white text-obsidian-950 text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-vault-gold hover:text-obsidian-950 transition-colors duration-300 shadow-contact"
          >
            Get Notified
          </motion.button>

          {/* Hamburger (Mobile Menu Toggle) */}
          <button 
            className="flex md:hidden flex-col gap-1.5 p-2 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            <motion.span 
              animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-white block rounded-full"
            />
            <motion.span 
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 bg-white block rounded-full"
            />
            <motion.span 
              animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-white block rounded-full"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed inset-0 bg-obsidian-950 pt-24 px-6 z-40 overflow-hidden"
          >
            <div className="flex flex-col gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-light text-white/90 hover:text-vault-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 px-8 py-4 bg-vault-gold text-obsidian-950 font-bold tracking-[0.2em] uppercase rounded-sm self-start"
              >
                Get Notified
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  const { ref, springX, springY, handleMouseMove, handleMouseLeave } =
    useMagneticHover<HTMLDivElement>(0.25);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      <a
        href={href}
        className="label-swiss text-white/60 hover:text-white transition-colors duration-300 cursor-pointer relative group"
      >
        {label}
        <span className="absolute -bottom-1 left-0 w-0 h-px bg-vault-gold group-hover:w-full transition-all duration-300" />
      </a>
    </motion.div>
  );
}
