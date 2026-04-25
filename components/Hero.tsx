import React, { useState } from 'react';
import { motion } from 'motion/react';
import Button from './Button';

const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const localImage = "/hero.jpg"; // Nome do ficheiro local
  const fallbackImage = "https://images.unsplash.com/photo-1497366216548-37526070297c?q=90&w=2400&auto=format&fit=crop";

  return (
    <section id="home" className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 0.3 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={imgError ? fallbackImage : localImage}
          onError={() => setImgError(true)}
          alt="Espaço de trabalho criativo com computador" 
          className="w-full h-full object-cover transition-transform duration-[30s] hover:scale-110"
        />
        {/* Improved Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60"></div>
        {/* Decorative element */}
        <div className="absolute bottom-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange/10 to-transparent pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange/10 text-orange border border-orange/20 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-sm shadow-sm">
              Alexandre Godinho
            </span>
            <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl text-white mb-8 leading-[1.1] tracking-tight">
              O seu parceiro no <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange to-white relative">
                mundo digital.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-orange" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 2.99996 83.25 0.25 198 7.99996" stroke="currentColor" strokeWidth="3"></path></svg>
              </span>
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-sans text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
              Desenho a sua autonomia digital. Websites com <strong className="text-white font-semibold">clareza</strong>, <strong className="text-white font-semibold">estratégia</strong> e um acompanhamento próximo do seu negócio.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <Button href="/orcamento" variant="primary" className="text-lg px-10 py-4">
              Começar Projeto
            </Button>
            <Button href="/portfolio" variant="outline-white" className="text-lg px-10 py-4">
              Ver Portfólio
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator - Mouse Icon */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center transition-opacity hover:opacity-100 duration-300"
      >
        <div className="w-[30px] h-[50px] border-2 border-white/50 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;