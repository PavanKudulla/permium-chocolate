import { motion } from 'framer-motion';

const Extras = () => {
  return (
    <>
      {/* OUR PROCESS SECTION */}
      <section className="py-32 bg-[#120C0A] relative overflow-hidden px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-gold-light tracking-[0.3em] text-xs md:text-sm uppercase font-sans mb-4">
              Our Process
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground font-light">
              From Bean to <span className="italic text-gold">Masterpiece</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative h-[600px] rounded-3xl overflow-hidden glass border-white/5"
            >
              <img 
                src="/images/cocoa_beans.png" 
                alt="Cocoa Beans" 
                className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all duration-700 hover:scale-105"
              />
            </motion.div>

            <div className="space-y-12">
              {[
                { step: '01', title: 'Ethical Sourcing', desc: 'We hand-select only the top 1% of fine flavor cacao from sustainable single-estate farms in Ecuador and Madagascar.' },
                { step: '02', title: 'Masterful Roasting', desc: 'Beans are micro-roasted in small batches to awaken their unique terroir and complex aromatic profiles.' },
                { step: '03', title: 'Patient Conching', desc: 'Up to 72 hours of traditional stone grinding ensures a velvet-smooth texture that melts instantly on the palate.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="group"
                >
                  <div className="flex items-baseline space-x-6">
                    <span className="text-3xl font-serif text-gold-dark/50 group-hover:text-gold transition-colors">{item.step}</span>
                    <div>
                      <h4 className="text-2xl font-serif text-foreground mb-3">{item.title}</h4>
                      <p className="text-foreground/60 font-sans leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#17100D] border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-gold text-4xl mb-6 block">"</span>
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-serif text-foreground/90 font-light leading-snug mb-8"
          >
            An absolute revelation. The Midnight Noir truffle completely redefined my understanding of what chocolate could be. It is, quite simply, edible art.
          </motion.h3>
          <div className="text-gold-light uppercase tracking-widest text-sm">
            — The Culinary Review
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-40 bg-gradient-to-b from-[#120C0A] to-[#0A0705] relative px-6 text-center overflow-hidden border-t border-white/5">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 flex justify-center items-center space-x-6">
              <span className="w-16 h-[1px] bg-gold/30"></span>
              <span className="text-gold tracking-[0.4em] uppercase text-[10px] font-sans font-medium">Exclusive</span>
              <span className="w-16 h-[1px] bg-gold/30"></span>
            </div>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground mb-8 font-light tracking-wide leading-tight">
              Join the <span className="italic text-gold">Inner Circle</span>
            </h3>
            <p className="text-foreground/50 mb-14 text-lg font-sans font-light max-w-xl mx-auto leading-relaxed">
              Subscribe to receive exclusive access to our limited-edition seasonal releases, private tasting events, and the art of chocolate.
            </p>
            <form className="flex flex-col sm:flex-row gap-0 justify-center relative max-w-xl mx-auto group shadow-2xl" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                className="bg-[#17100D]/80 backdrop-blur-md border border-white/10 group-hover:border-white/20 focus:border-gold/50 rounded-none px-8 py-5 text-foreground focus:outline-none w-full font-sans text-sm transition-all duration-500 placeholder:text-foreground/30 placeholder:font-light"
                required
              />
              <button className="bg-gold text-[#120C0A] uppercase tracking-[0.2em] text-xs font-bold px-12 py-5 sm:ml-0 hover:bg-white hover:text-[#120C0A] transition-all duration-500 transform border border-gold hover:border-white">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Extras;
