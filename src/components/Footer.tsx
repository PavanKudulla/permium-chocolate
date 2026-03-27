export default function Footer() {
  return (
    <footer className="bg-[#050302] border-t border-white/5 pt-32 pb-12 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background glow for luxury vibe */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-gold/5 rounded-[100%] blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto mb-20">
        <h2 className="text-[14vw] md:text-[10vw] font-serif text-center font-light leading-none tracking-tight text-foreground/5 bg-clip-text text-transparent bg-gradient-to-b from-foreground/60 to-transparent select-none pointer-events-none mb-20 md:mb-32">
          LUMIÈRE & COCOA
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 relative z-10">
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold-dark font-serif text-2xl lg:text-3xl mb-8 leading-snug">
                The pinnacle <br className="hidden md:block" />of indulgence.
              </p>
              <p className="text-foreground/50 font-sans max-w-sm leading-relaxed font-light mb-12">
                Crafting the world's most luxurious chocolate experiences through sustainable farming, masterful tempering, and an unbridled passion for the art of cacao.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-gold tracking-[0.2em] font-sans uppercase text-[10px] mb-4">Atelier & Boutique</h4>
              <p className="text-foreground/60 font-sans font-light text-sm">
                1240 Artisan Way<br/>
                Geneva, Switzerland
              </p>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-gold tracking-[0.2em] font-sans uppercase text-[10px] mb-8">Explore</h4>
            <ul className="space-y-5">
              {['The Collections', 'Our Terroir', 'Mastery Process', 'Corporate Gifting', 'The Journal'].map(link => (
                <li key={link}>
                  <a href="#" className="text-foreground/60 font-sans text-sm font-light hover:text-white hover:ml-2 transition-all duration-300 inline-block relative group">
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-400 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-start-10">
            <h4 className="text-gold tracking-[0.2em] font-sans uppercase text-[10px] mb-8">Concierge</h4>
            <ul className="space-y-6 mb-12">
              <li className="text-foreground/60 font-sans text-sm font-light hover:text-white transition-colors cursor-pointer group">
                <span className="block text-foreground/40 text-[10px] uppercase mb-2 tracking-wider">Email</span>
                <span className="group-hover:text-gold transition-colors block border-b border-transparent group-hover:border-gold/30 pb-1">concierge@lumierecocoa.com</span>
              </li>
              <li className="text-foreground/60 font-sans text-sm font-light hover:text-white transition-colors cursor-pointer group">
                <span className="block text-foreground/40 text-[10px] uppercase mb-2 tracking-wider">Telephone</span>
                <span className="group-hover:text-gold transition-colors block">+1 (800) 555-0198</span>
              </li>
            </ul>
            
            <h4 className="text-gold tracking-[0.2em] font-sans uppercase text-[10px] mb-6">Connect</h4>
            <div className="flex space-x-6">
              {['Instagram', 'Twitter', 'Pinterest'].map(social => (
                <a key={social} href="#" className="text-foreground/40 hover:text-gold font-sans text-xs uppercase tracking-widest transition-colors relative group">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
        <p className="text-foreground/30 font-sans text-[11px] uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Lumière & Cocoa. All rights reserved.
        </p>
        <div className="flex space-x-8">
          <a href="#" className="text-foreground/30 hover:text-foreground/80 font-sans text-[11px] uppercase tracking-widest transition-colors">Privacy</a>
          <a href="#" className="text-foreground/30 hover:text-foreground/80 font-sans text-[11px] uppercase tracking-widest transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
