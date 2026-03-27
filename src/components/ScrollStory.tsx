import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storySteps = [
  {
    image: '/images/wrapped_chocolate_bar.png',
    title: 'The Anticipation',
    text: 'It begins with the unwrapping. The crisp sound of premium gold foil revealing the dark treasure within.'
  },
  {
    image: '/images/premium_chocolate_bar.png',
    title: 'The Reveal',
    text: 'Flawlessly tempered dark chocolate with a mirror-like gloss and a satisfying snap that signifies true craftsmanship.'
  },
  {
    image: '/images/chocolate_bar_pieces.png',
    title: 'The Break',
    text: 'Releasing complex aromas of roasted cocoa, Madagascar vanilla, and subtle notes of dark cherry.'
  },
  {
    image: '/images/liquid_chocolate_splash.png',
    title: 'The Melt',
    text: 'Transforming on the palate into a rich, velvety liquid that envelopes your senses in pure indulgence.'
  }
];

const ScrollStory = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const textsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Setup initial states
      imagesRef.current.forEach((img, i) => {
        if (i !== 0) gsap.set(img, { opacity: 0, scale: 1.1 });
      });
      textsRef.current.forEach((text, i) => {
        if (i !== 0) gsap.set(text, { opacity: 0, y: 20 });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=600%", // Increased scroll distance
          pin: true,
          scrub: 1,
        }
      });

      for (let i = 0; i < 3; i++) {
        // Pause so the user can read the current text
        timeline.to({}, { duration: 0.3 });
        
        // Fade out current text explicitly before image transitions
        timeline.to(textsRef.current[i], { opacity: 0, y: -20, duration: 0.4 });
        
        // Crossfade images
        timeline.to(imagesRef.current[i], { opacity: 0, scale: 1.2, duration: 1 }, "-=0.1")
                .to(imagesRef.current[i+1], { opacity: 1, scale: 1, duration: 1 }, "<");
                
        // Fade in new text
        timeline.to(textsRef.current[i+1], { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
      }
      
      // Pause at the end for the last slide
      timeline.to({}, { duration: 0.3 });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-[#120C0A] overflow-hidden">
      {/* Background Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#17100D]/90 via-[#17100D]/50 to-transparent z-10" />

      {/* Images */}
      <div className="absolute inset-0 w-full h-full">
        {storySteps.map((step, i) => (
          <img 
            key={`img-${i}`}
            ref={(el) => { if (el) imagesRef.current[i] = el; }}
            src={step.image} 
            alt={step.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}
      </div>

      {/* Text Overlay */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center">
        <div className="w-full md:w-1/2 relative h-[300px]">
          {storySteps.map((step, i) => (
            <div 
              key={`text-${i}`}
              ref={(el) => { if (el) textsRef.current[i] = el; }}
              className={`absolute top-0 left-0 w-full ${i !== 0 ? 'opacity-0 translate-y-8' : 'opacity-100'}`}
            >
              <h4 className="text-gold-light tracking-[0.3em] text-sm uppercase mb-6 drop-shadow-md">
                Phase 0{i+1}.
              </h4>
              <h3 className="text-5xl md:text-7xl font-serif text-white mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] font-light">
                {step.title}
              </h3>
              <p className="text-white/80 font-sans text-xl leading-relaxed max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)] z-20" />
    </section>
  );
};

export default ScrollStory;
