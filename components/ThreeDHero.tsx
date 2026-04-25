import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Box, Users, Calendar, ArrowRight } from 'lucide-react';
import Button from './Button';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const ThreeDHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  
  // Refs for animated elements
  const mainTitleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null); // Lumen
  const card2Ref = useRef<HTMLDivElement>(null); // Axiom
  const card3Ref = useRef<HTMLDivElement>(null); // MarqueAqui
  const finalContentRef = useRef<HTMLDivElement>(null);
  const bgGradientRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "+=2000", // Scroll distance length (2000px of scroll)
        scrub: 1, // Smooth scrubbing
        pin: true, // Pin the container
        anticipatePin: 1,
      }
    });

    // Initial State: Title is visible, cards are small and far back (scale 0.5), Final content hidden
    // The animation simulates moving FORWARD in Z-space.

    // 1. Title zooms out and fades (flying past camera)
    tl.to(mainTitleRef.current, {
      scale: 3,
      opacity: 0,
      duration: 2,
      ease: "power1.inOut"
    }, 0);

    tl.to(subtitleRef.current, {
        scale: 2,
        opacity: 0,
        duration: 1.5,
        ease: "power1.inOut"
    }, 0.2);

    // 2. Apps "Fly in" from the back to the front
    // Card 1 (Left - Lumen)
    tl.fromTo(card1Ref.current, 
      { scale: 0, opacity: 0, x: -100, y: 50 },
      { scale: 1.2, opacity: 1, x: -250, y: 0, duration: 3, ease: "power2.out" },
      0.5
    );
    
    // Card 2 (Right - Axiom)
    tl.fromTo(card2Ref.current, 
      { scale: 0, opacity: 0, x: 100, y: -50 },
      { scale: 1.2, opacity: 1, x: 250, y: -100, duration: 3, ease: "power2.out" },
      0.7
    );

    // Card 3 (Center - MarqueAqui)
    tl.fromTo(card3Ref.current, 
      { scale: 0, opacity: 0, y: 100 },
      { scale: 1.2, opacity: 1, y: 200, duration: 3, ease: "power2.out" },
      0.9
    );

    // 3. Cards fly PAST the camera (zoom out huge)
    const exitTime = 2.5;
    tl.to(card1Ref.current, { scale: 4, x: -800, opacity: 0, duration: 2 }, exitTime);
    tl.to(card2Ref.current, { scale: 4, x: 800, opacity: 0, duration: 2 }, exitTime + 0.2);
    tl.to(card3Ref.current, { scale: 4, y: 800, opacity: 0, duration: 2 }, exitTime + 0.4);

    // 4. Background shift
    tl.to(bgGradientRef.current, {
        opacity: 1,
        duration: 4
    }, 0);

    // 5. Final Hero Content Reveal
    tl.fromTo(finalContentRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2 },
        exitTime + 1
    );

  }, { scope: containerRef });

  return (
    <div ref={triggerRef} className="relative w-full h-screen bg-navy overflow-hidden">
      {/* Sticky Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden perspective-1000">
        
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-navy z-0">
             <div ref={bgGradientRef} className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/50 via-navy to-black opacity-30 transition-opacity"></div>
             {/* Grid */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
        </div>

        {/* --- SCENE 1: INITIAL TEXT --- */}
        <div ref={mainTitleRef} className="absolute z-20 text-center px-4">
           <span className="inline-block py-1 px-3 rounded-full bg-orange/10 text-orange border border-orange/20 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              AG Webcraft
            </span>
            <h1 className="font-heading font-bold text-6xl md:text-8xl text-white leading-none tracking-tight">
              Autonomia <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange to-amber-300">Digital</span>
            </h1>
        </div>
        
        <div ref={subtitleRef} className="absolute z-20 mt-64 md:mt-80">
             <p className="text-gray-300 text-xl font-light tracking-wide">Scroll para explorar</p>
        </div>

        {/* --- SCENE 2: FLOATING APPS (3D CARDS) --- */}
        
        {/* Lumen Card (Left) */}
        <div ref={card1Ref} className="absolute z-30 opacity-0 w-64 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-orange/30 shadow-[0_0_50px_rgba(255,85,0,0.2)] flex flex-col items-center">
            <div className="w-12 h-12 bg-orange text-white rounded-xl flex items-center justify-center mb-4">
                <Box size={24} />
            </div>
            <h3 className="text-white font-bold text-xl">Lumen</h3>
            <p className="text-gray-400 text-xs text-center mt-2">CRM & Orçamentos Rápidos</p>
        </div>

        {/* Axiom Card (Right) */}
        <div ref={card2Ref} className="absolute z-30 opacity-0 w-64 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-cyan-400/30 shadow-[0_0_50px_rgba(34,211,238,0.2)] flex flex-col items-center">
            <div className="w-12 h-12 bg-cyan-500 text-white rounded-xl flex items-center justify-center mb-4">
                <Users size={24} />
            </div>
            <h3 className="text-white font-bold text-xl">Axiom</h3>
            <p className="text-gray-400 text-xs text-center mt-2">Gestão de Equipas</p>
        </div>

         {/* MarqueAqui Card (Center Bottom) */}
         <div ref={card3Ref} className="absolute z-30 opacity-0 w-64 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-emerald-400/30 shadow-[0_0_50px_rgba(52,211,153,0.2)] flex flex-col items-center">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center mb-4">
                <Calendar size={24} />
            </div>
            <h3 className="text-white font-bold text-xl">MarqueAqui</h3>
            <p className="text-gray-400 text-xs text-center mt-2">Agendamento Automático</p>
        </div>


        {/* --- SCENE 3: FINAL HERO CONTENT --- */}
        <div ref={finalContentRef} className="absolute z-40 opacity-0 text-center max-w-4xl px-4">
          <h2 className="font-heading font-bold text-5xl sm:text-7xl text-white mb-8 leading-[1.1]">
            O seu parceiro no <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange to-white">
              futuro digital.
            </span>
          </h2>
          <p className="font-sans text-lg sm:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
             Websites com clareza, estratégia e ferramentas SaaS que eliminam o caos do seu negócio.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button href="/orcamento" variant="primary" className="text-lg px-10 py-4 shadow-[0_0_30px_rgba(255,85,0,0.3)] hover:shadow-[0_0_50px_rgba(255,85,0,0.5)]">
              Começar Projeto
            </Button>
            <Button href="/portfolio" variant="outline-white" className="text-lg px-10 py-4">
              Ver Portfólio
            </Button>
          </div>
        </div>

      </div>
      
      {/* Scroll indicator - Mouse Icon */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 transition-opacity hover:opacity-100 duration-300 z-50 pointer-events-none">
        <div className="w-[30px] h-[50px] border-2 border-white/50 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll"></div>
        </div>
      </div>
    </div>
  );
};

export default ThreeDHero;