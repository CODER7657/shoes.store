import { motion } from 'framer-motion';
import AnimatedText, { FadeUp } from './AnimatedText';
import { SLIDES_ITEMS } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function SlidesSection() {
  const { openProductModal } = useCart();

  return (
    <section id="slides" className="relative py-luxury bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <FadeUp>
          <span className="label-swiss text-vault-gold flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-vault-gold" />
            Lounge Elements
          </span>
        </FadeUp>
        <AnimatedText
          text="Minimalist Recovery"
          as="h2"
          className="text-display-lg text-white"
          delay={0.1}
        />
        <FadeUp delay={0.2}>
          <p className="text-body-lg text-white/40 mt-4 max-w-lg">
            High-fashion slides engineered for post-game recovery and undeniable street presence.
          </p>
        </FadeUp>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SLIDES_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 25, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => openProductModal(item)}
              className="group relative h-[500px] rounded-xl overflow-hidden bg-obsidian-900 border border-white/5 cursor-pointer"
            >
              {/* Product Image as background */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              {/* Grading Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
              
              {/* Tag */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase bg-vault-gold/10 text-vault-gold border border-vault-gold/20 rounded-sm">
                  {item.tag}
                </span>
              </div>
              
              {/* Bottom Details */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-vault-gold transition-colors">{item.name}</h3>
                <p className="text-sm text-white/50 mb-3">{item.colorway}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white tracking-widest">{item.price}</span>
                  <span className="label-swiss text-vault-gold opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                    Add to Cart →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
