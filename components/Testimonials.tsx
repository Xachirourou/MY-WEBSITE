import React, { useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import ScrollReveal from './ScrollReveal';
import { motion, AnimatePresence } from 'motion/react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        handleNext();
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, handleNext]);

  const currentTestimonial = TESTIMONIALS[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      filter: 'blur(4px)'
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: 'blur(0px)'
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      filter: 'blur(4px)'
    })
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 dark:bg-orange/10 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-navy/5 dark:bg-white/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-white dark:bg-slate-800 text-orange rounded-full flex items-center justify-center shadow-md">
              <Quote size={32} fill="currentColor" strokeWidth={0} />
            </div>
          </div>
          
          <h2 className="font-sans font-bold text-xs text-navy/60 dark:text-gray-400 uppercase tracking-[0.2em] mb-8">
            A Voz dos Meus Clientes
          </h2>

          <div className="relative min-h-[220px] flex items-center justify-center">
            {/* Nav Buttons */}
            <button 
              onClick={() => { setIsAutoPlaying(false); handlePrev(); }}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-navy/30 dark:text-white/30 hover:text-orange dark:hover:text-orange hover:bg-orange/10 dark:hover:bg-orange/10 rounded-full transition-all hidden md:block z-20"
            >
              <ChevronLeft size={28} />
            </button>
            
            <button 
              onClick={() => { setIsAutoPlaying(false); handleNext(); }}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-navy/30 dark:text-white/30 hover:text-orange dark:hover:text-orange hover:bg-orange/10 dark:hover:bg-orange/10 rounded-full transition-all hidden md:block z-20"
            >
              <ChevronRight size={28} />
            </button>

            {/* Carousel Content */}
            <div className="w-full max-w-3xl mx-auto px-4 md:px-12 relative h-full flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure 
                  key={currentIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                    filter: { duration: 0.2 }
                  }}
                  className="absolute w-full"
                >
                  <blockquote className="mb-8">
                    <p className="font-heading font-medium text-xl md:text-2xl text-navy dark:text-white italic leading-relaxed">
                      "{currentTestimonial.text}"
                    </p>
                  </blockquote>
                  <figcaption className="flex flex-col items-center">
                    <div className="w-8 h-1 bg-orange mb-4"></div>
                    <div className="font-bold text-navy dark:text-white text-lg">{currentTestimonial.author}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{currentTestimonial.role}</div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => { 
                  setIsAutoPlaying(false); 
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index); 
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-orange w-8' : 'bg-gray-300 dark:bg-slate-700 w-2 hover:bg-gray-400 dark:hover:bg-slate-600'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;