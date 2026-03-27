import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useTransform } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [imagesLoaded, setImagesLoaded] = useState(false);
  
  const yText = useTransform(scrollY, [0, 800], [0, -150]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const frameCount = 240;
    const currentFrame = (index: number) => {
      const paddedIndex = index.toString().padStart(3, '0');
      return `/hero-animations/ezgif-frame-${paddedIndex}.jpg`;
    };

    const images: HTMLImageElement[] = [];
    const airpods = {
      frame: 1
    };

    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            loadedCount++;
            if (loadedCount === frameCount) {
                setImagesLoaded(true);
                handleResize(); // trigger first render with correct size
            }
        };
        images.push(img);
    }

    let ctx = gsap.context(() => {
      gsap.to(airpods, {
        frame: frameCount,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=600%", // Longer scroll for more frames
          scrub: 1.5,    // Slightly increased scrub for smoother interpolation over more frames
          pin: true,
        },
        onUpdate: () => render(airpods.frame)
      });

      // Text animation initial reveal
      gsap.from(textRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.2,
      });
    }, containerRef);

    function render(frameIndex: number) {
      const img = images[Math.max(0, Math.min(Math.round(frameIndex) - 1, frameCount - 1))];
      if (img && img.complete && canvasRef.current) {
        context!.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        
        // Hardware accelerated bilinear usually looks sharpest for this
        context!.imageSmoothingEnabled = true;

        // draw object-fit scale-down / cover
        const hRatio = canvasRef.current.width / img.width;
        const vRatio = canvasRef.current.height / img.height;
        const ratio  = Math.max(hRatio, vRatio);
        const centerShift_x = (canvasRef.current.width - img.width * ratio) / 2;
        const centerShift_y = (canvasRef.current.height - img.height * ratio) / 2;  
        
        context!.drawImage(img, 0, 0, img.width, img.height,
                           centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);  
      }
    }
    
    const handleResize = () => {
      if (!canvasRef.current) return;
      
      // Let CSS handle the layout dimension smoothly without inline constraints
      canvasRef.current.style.width = '100%';
      canvasRef.current.style.height = '100%';
      
      const rect = canvasRef.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      
      // Exactly match the physical screen pixels
      canvasRef.current.width = rect.width * dpr;
      canvasRef.current.height = rect.height * dpr;

      render(airpods.frame);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Initial size
    handleResize();

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* Canvas for Scroll Animation */}
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 left-0 w-full h-full z-0 filter brightness-90"
      />

      {/* Intro Text Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center pointer-events-none">
        <motion.div 
          ref={textRef} 
          style={{ y: yText, opacity: opacityText }}
          className="relative z-20 flex flex-col items-center justify-center text-center pointer-events-auto mt-[-10vh]"
        >
          <h2 className="text-gold-light tracking-[0.3em] text-sm md:text-md uppercase font-sans mb-4 drop-shadow-md">
            Artisanal Cacao
          </h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white font-bold leading-none tracking-tight drop-shadow-2xl">
             Indulgence,<br />
             <span className="text-gradient inline-block mt-2">Perfected.</span>
          </h1>
          <p className="mt-8 text-white max-w-lg text-lg font-sans font-light drop-shadow-lg">
             Experience the richest, velvet-smooth premium chocolate crafted to awaken your senses.
          </p>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-80 pointer-events-none">
        <span className="text-xs uppercase tracking-[0.3em] font-sans text-white mb-2 drop-shadow-md">Scroll to Unveil</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
      </div>

      {/* Loading State Overlay */}
      {!imagesLoaded && (
        <div className="absolute inset-0 z-50 bg-black flex items-center justify-center transition-opacity duration-1000">
          <div className="w-16 h-16 border-4 border-gold/20 border-t-gold rounded-full animate-spin" />
        </div>
      )}
    </section>
  );
};

export default Hero;
