import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sizes = [
  {
    id: 'tasting',
    name: 'Tasting Box',
    desc: 'Perfect for discovering our core collection.',
    pieces: '6 Pieces',
    weight: '75g',
    price: '$24'
  },
  {
    id: 'signature',
    name: 'Signature Collection',
    desc: 'Our most popular selection of classic and seasonal flavors.',
    pieces: '15 Pieces',
    weight: '190g',
    price: '$58'
  },
  {
    id: 'grand',
    name: 'Grand Indulgence',
    desc: 'The ultimate luxury experience in a handcrafted wooden tier box.',
    pieces: '36 Pieces',
    weight: '450g',
    price: '$135'
  }
];

const SizeSelector = () => {
  const [selectedSize, setSelectedSize] = useState('signature');

  return (
    <section className="py-32 bg-[#17100D] relative px-6 md:px-12 lg:px-24 border-b border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        {/* Left Side: Product Image (changes based on selection) */}
        <div className="w-full md:w-1/2 relative h-[500px] flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none" />
          <AnimatePresence mode="popLayout">
            <motion.img
              key={selectedSize}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              src={`/images/luxury_dark_truffle.png`} // using the dark truffle as placeholder for box
              alt={`Box ${selectedSize}`}
              className="relative z-10 w-3/4 max-w-[400px] object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)]"
            />
          </AnimatePresence>
        </div>

        {/* Right Side: Options */}
        <div className="w-full md:w-1/2">
          <h2 className="text-gold-light tracking-[0.3em] text-xs uppercase font-sans mb-4">
            Curate Your Experience
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-12">
            Select an <span className="italic text-gold">Edition</span>
          </h3>

          <div className="space-y-6">
            {sizes.map((size) => {
              const isActive = selectedSize === size.id;
              
              return (
                <motion.div
                  key={size.id}
                  onClick={() => setSelectedSize(size.id)}
                  whileHover={{ y: -2 }}
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-500 overflow-hidden ${
                    isActive 
                      ? 'bg-[#1F1511] border-gold border shadow-[0_10px_30px_rgba(212,175,55,0.15)] shadow-gold/10' 
                      : 'bg-white/5 border border-white/5 hover:border-gold/30 hover:bg-white/10'
                  }`}
                >
                  {/* Active highlight background sweep */}
                  {isActive && (
                    <motion.div 
                      layoutId="active-glow"
                      className="absolute inset-0 bg-gradient-to-r from-gold/5 via-gold/10 to-transparent pointer-events-none"
                    />
                  )}

                  <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <h4 className={`text-xl font-serif mb-2 transition-colors ${isActive ? 'text-gold' : 'text-foreground'}`}>
                        {size.name}
                      </h4>
                      <p className="text-foreground/60 text-sm font-sans mb-4 max-w-sm">
                        {size.desc}
                      </p>
                      <div className="flex space-x-4 text-xs tracking-widest uppercase text-foreground/40 font-sans">
                        <span>{size.pieces}</span>
                        <span>•</span>
                        <span>{size.weight}</span>
                      </div>
                    </div>
                    <div className={`text-2xl font-serif transition-colors ${isActive ? 'text-white' : 'text-foreground/70'}`}>
                      {size.price}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.button 
            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(212,175,55,0.3)" }}
            whileTap={{ scale: 0.98, translateY: 2 }}
            className="mt-12 w-full py-5 bg-gold text-[#120C0A] uppercase tracking-widest text-sm font-semibold
              hover:bg-gold-light transition-all duration-300 rounded-xl shadow-lg shadow-gold/20"
          >
            Add to Cart • {sizes.find(s => s.id === selectedSize)?.price}
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default SizeSelector;
