import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function ProductModal() {
  const { isProductModalOpen, selectedProduct, closeProductModal, addToCart } = useCart();

  // Guard to prevent rendering if no product is selected
  if (!selectedProduct) return null;

  return (
    <AnimatePresence>
      {isProductModalOpen && (
        <>
          {/* Backdrop and Wrapper */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="fixed inset-0 bg-obsidian-950/80 backdrop-blur-md z-[100] cursor-pointer flex items-center justify-center p-4"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[900px] h-[calc(100vh-4rem)] md:h-[600px] max-h-[800px] bg-obsidian-900 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-elevation-3 border border-white/5 cursor-default relative"
            >
            {/* Left Image Section */}
            <div className="relative h-[300px] md:h-full md:w-1/2 bg-obsidian-950 flex items-center justify-center p-8">
              {/* Soft glow behind image */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(196,166,97,0.1) 0%, transparent 60%)' }}
              />
              {selectedProduct.image ? (
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain relative z-10 drop-shadow-2xl mix-blend-screen"
                />
              ) : (
                <div className="text-white/20 font-mono">No Image Available</div>
              )}
              {/* Tag Badge */}
              <div className="absolute top-6 left-6 z-20">
                <span className="px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase bg-vault-gold/10 text-vault-gold border border-vault-gold/20 rounded-sm">
                  {selectedProduct.tag}
                </span>
              </div>
            </div>

            {/* Right Details Section */}
            <div className="h-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <button 
                  onClick={closeProductModal}
                  aria-label="Close Product Details"
                  className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                
                <h2 className="text-3xl md:text-4xl font-light text-white mb-2 pr-8">{selectedProduct.name}</h2>
                <p className="text-white/40 mb-6">{selectedProduct.colorway}</p>
                <div className="text-3xl font-bold text-white mb-8">{selectedProduct.price}</div>
                
                <p className="text-sm text-white/60 leading-relaxed mb-8">
                  {selectedProduct.desc || "Experience the pinnacle of luxury streetwear. Precision engineered with museum-quality materials and unparalleled craftsmanship."}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#d4b76e' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addToCart(selectedProduct)}
                className="w-full py-4 bg-vault-gold text-obsidian-950 font-bold tracking-[0.1em] uppercase rounded-sm shadow-elevation-2 flex items-center justify-center gap-2"
              >
                <span>Add to Cart</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </motion.button>
            </div>
          </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
