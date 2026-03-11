import { motion } from 'framer-motion';

const FOOTER_LINKS = {
  Product: ['All Sneakers', 'New Releases', 'Upcoming', 'Archive'],
  Company: ['About', 'Careers', 'Press', 'Contact'],
  Support: ['FAQ', 'Shipping', 'Returns', 'Size Guide'],
  Legal: ['Privacy', 'Terms', 'Cookies'],
};

export default function Footer() {
  return (
    <footer className="relative bg-obsidian-950 border-t border-white/5">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-vault-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <motion.div
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 border-2 border-vault-gold rounded-sm flex items-center justify-center">
                <span className="text-vault-gold text-sm font-black tracking-tighter">
                  SV
                </span>
              </div>
              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-white/80">
                HashHawks
              </span>
            </motion.div>
            <p className="text-sm text-white/30 leading-relaxed max-w-[200px]">
              Curating the world's most exclusive sneakers since 2024.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="label-swiss text-white/50 mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/30 hover:text-vault-gold transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-xs text-white/20">
            © 2025 HashHawks. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-6">
            {['Instagram', 'Twitter', 'TikTok'].map((social) => (
              <motion.a
                key={social}
                href="#"
                whileHover={{ y: -2, color: '#c4a661' }}
                className="text-xs text-white/30 tracking-widest uppercase hover:text-vault-gold transition-colors duration-300"
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Giant watermark */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <p className="text-[12vw] font-black text-white/[0.015] text-center leading-none select-none">
          HASHHAWKS
        </p>
      </div>
    </footer>
  );
}
