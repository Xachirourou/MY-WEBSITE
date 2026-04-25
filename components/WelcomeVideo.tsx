import React, { useState, useEffect } from 'react';
import { X, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WelcomeVideo: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // Show after a short delay on first load
    const hasSeenVideo = sessionStorage.getItem('hasSeenWelcomeVideo');
    if (!hasSeenVideo) {
        const timer = setTimeout(() => setIsVisible(true), 1500);
        return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('hasSeenWelcomeVideo', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4 }}
          className={`fixed z-[55] ${
            isMinimized 
            ? 'bottom-24 right-6 w-64 sm:w-80' 
            : 'inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
          }`}
        >
          <motion.div 
            layout
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 ${
              isMinimized ? 'aspect-video w-full' : 'w-full max-w-4xl aspect-video'
            }`}
          >
            
            {/* Controls */}
            <div className="absolute top-4 right-4 z-20 flex gap-2">
                {!isMinimized && (
                    <button 
                        onClick={() => setIsMinimized(true)} 
                        className="bg-black/50 text-white p-2 rounded-full hover:bg-orange transition-colors backdrop-blur-md flex items-center justify-center"
                        title="Minimizar"
                    >
                        <Minus size={20} />
                    </button>
                )}
                <button 
                    onClick={handleClose}
                    className="bg-black/50 text-white p-2 rounded-full hover:bg-red-500 transition-colors backdrop-blur-md flex items-center justify-center"
                    title="Fechar"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Video Container */}
            <div className="w-full h-full bg-navy flex items-center justify-center relative group">
                {/* Stock video for demo purposes */}
                <video 
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    src="https://cdn.coverr.co/videos/coverr-working-on-a-laptop-in-a-coffee-shop-4606/1080p.mp4" 
                />
                
                <AnimatePresence>
                  {!isMinimized && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: 0.2 }}
                        className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                      >
                          <div className="max-w-2xl">
                              <span className="inline-block py-1 px-2 rounded bg-orange/20 text-orange border border-orange/30 text-xs font-bold tracking-widest uppercase mb-3 backdrop-blur-md">
                                  Bem-vindo
                              </span>
                              <h3 className="text-white font-heading font-bold text-2xl md:text-3xl mb-2">Olá! Eu sou o Alexandre. 👋</h3>
                              <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                                  Obrigado por visitar. Estou aqui para desenhar a sua autonomia digital. Explore o meu portfólio ou envie-me uma mensagem se quiser discutir o seu próximo projeto.
                              </p>
                          </div>
                      </motion.div>
                  )}
                </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeVideo;