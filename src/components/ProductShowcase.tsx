import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Midnight Noir Truffle',
    description: 'A 75% dark chocolate shell filled with a velvety, bittersweet ganache and dusted with fine cocoa powder and gold leaf.',
    image: '/images/luxury_dark_truffle.png',
    notes: ['Roasted Cocoa', 'Espresso', 'Dark Cherry'],
    ingredients: ['75% Ecuadorian Cacao', 'Heavy Cream', 'Madagascar Vanilla', 'Edible Gold Leaf']
  },
  {
    id: 2,
    name: 'Golden Caramel Dome',
    description: 'Rich milk chocolate enveloping a liquid center of salted French caramel, creating a perfect balance of sweet and savory.',
    image: '/images/luxury_gold_truffle.png',
    notes: ['Salted Caramel', 'Toasted Nuts', 'Brown Butter'],
    ingredients: ['45% Milk Chocolate', 'Sea Salt', 'Artisanal Butter', 'Cane Sugar']
  },
  {
    id: 3,
    name: 'Vanilla Bean Cloud',
    description: 'An ethereal white chocolate truffle infused with real Madagascar vanilla bean specks, offering a creamy, melt-in-mouth experience.',
    image: '/images/luxury_white_truffle.png',
    notes: ['Madagascar Vanilla', 'Sweet Cream', 'Subtle Floral'],
    ingredients: ['35% Cocoa Butter', 'Whole Milk Powder', 'Vanilla Caviar', 'Cane Sugar']
  }
];

const ProductShowcase = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  return (
    <section className="relative min-h-screen w-full bg-[#1A120F] py-32 px-6 md:px-12 lg:px-24">
      {/* Background Texture/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.05)_0%,rgba(26,18,15,1)_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <h2 className="text-gold-light tracking-[0.3em] text-xs md:text-sm uppercase font-sans mb-4">
            The Collection
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground font-light">
            Crafted for <span className="italic text-gold">Craving</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              layoutId={`card-${product.id}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              className="group relative flex flex-col items-center cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Image Container with Hover Effects */}
              <div className="relative w-64 h-64 md:w-full md:h-80 mb-8 overflow-hidden rounded-full md:rounded-2xl transition-all duration-700 glass border-white/5 group-hover:border-gold/30">
                {/* Shine Sweep Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-[150%] skew-x-[-30deg] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out z-20 pointer-events-none" />
                
                <motion.img 
                  layoutId={`image-${product.id}`}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-1000 ease-out brightness-90 group-hover:brightness-110"
                />
              </div>

              <motion.div layoutId={`text-container-${product.id}`} className="text-center">
                <motion.h4 layoutId={`title-${product.id}`} className="text-xl md:text-2xl font-serif text-foreground mb-3 group-hover:text-gold transition-colors duration-500">
                  {product.name}
                </motion.h4>
                <p className="text-foreground/50 font-sans text-sm line-clamp-2">
                  {product.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Premium Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Dark Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl z-40"
            />
            
            {/* Modal Content */}
            <motion.div 
              layoutId={`card-${selectedProduct.id}`}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none"
            >
              <div className="bg-[#120C0A] w-full max-w-5xl rounded-3xl overflow-hidden glass-dark border-gold/20 flex flex-col md:flex-row relative pointer-events-auto">
                
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-6 right-6 z-50 p-2 rounded-full bg-white/5 hover:bg-white/10 text-foreground/70 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>

                {/* Left side Image */}
                <div className="w-full md:w-1/2 h-64 md:h-[600px] relative overflow-hidden bg-black/50 flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)]" />
                  <motion.img 
                    layoutId={`image-${selectedProduct.id}`}
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Right side Info */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <motion.div layoutId={`text-container-${selectedProduct.id}`}>
                    <motion.h4 layoutId={`title-${selectedProduct.id}`} className="text-3xl md:text-5xl font-serif text-gold leading-tight mb-6">
                      {selectedProduct.name}
                    </motion.h4>
                    
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="text-foreground/70 font-sans text-lg mb-10 leading-relaxed font-light"
                    >
                      {selectedProduct.description}
                    </motion.p>
                  </motion.div>

                  <div className="grid grid-cols-2 gap-8 mb-10">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      <h5 className="text-gold-light uppercase tracking-widest text-xs mb-4">Tasting Notes</h5>
                      <ul className="space-y-2">
                        {selectedProduct.notes.map((note, i) => (
                          <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            className="text-foreground/80 flex items-center text-sm"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold mr-3" />
                            {note}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      <h5 className="text-gold-light uppercase tracking-widest text-xs mb-4">Ingredients</h5>
                      <ul className="space-y-2">
                        {selectedProduct.ingredients.map((item, i) => (
                          <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            className="text-foreground/80 flex items-center text-sm"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-border mr-3" />
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  <motion.button 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="w-full py-4 bg-gold text-[#120C0A] uppercase tracking-widest text-sm font-semibold
                      hover:bg-gold-light transition-all duration-300 rounded-xl
                      active:scale-[0.98] shadow-lg shadow-gold/20"
                  >
                    Add to Cart • $24
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductShowcase;
