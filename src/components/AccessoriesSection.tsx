import { motion } from 'framer-motion';
import AnimatedText, { FadeUp } from './AnimatedText';
import { ACCESSORY_ITEMS } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function AccessoriesSection() {
  const { openProductModal } = useCart();

  return (
    <section id="accessories" className="relative py-luxury bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center">
        <FadeUp>
          <span className="label-swiss text-vault-gold flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-vault-gold" />
            Tactical & Travel
            <span className="w-8 h-px bg-vault-gold" />
          </span>
        </FadeUp>
        <AnimatedText
          text="Premium Logistics"
          as="h2"
          className="text-display-lg text-white mx-auto"
          delay={0.1}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {ACCESSORY_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              onClick={() => openProductModal(item)}
              className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer border border-white/5 h-[600px] shadow-elevation-1 hover:shadow-elevation-3 transition-shadow duration-500"
            >
              {/* Product Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/80 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-xs font-bold tracking-[0.2em] text-vault-gold mb-2 block uppercase">{item.tag}</span>
                <h3 className="text-3xl lg:text-4xl font-light text-white mb-2">{item.name}</h3>
                <p className="text-white/60 text-sm max-w-sm mb-6">{item.desc}</p>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-2xl font-bold text-white tracking-widest">{item.price}</span>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-vault-gold group-hover:text-black group-hover:border-transparent transition-all duration-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
