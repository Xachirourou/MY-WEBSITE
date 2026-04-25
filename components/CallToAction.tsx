import React from 'react';
import Button from './Button';
import ScrollReveal from './ScrollReveal';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Rocket } from 'lucide-react';

const CallToAction: React.FC = () => {
  const location = useLocation();

  // Don't show CTA on Contact or Quote pages to avoid redundancy
  if (location.pathname === '/contacto' || location.pathname === '/orcamento') {
    return null;
  }

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange to-amber-500 dark:from-slate-950 dark:to-slate-900 border-t border-white/10 transition-all duration-300">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-origami-pattern opacity-[0.1] dark:opacity-[0.03] pointer-events-none"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/20 dark:bg-orange/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy/20 dark:bg-lightblue/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <ScrollReveal animation="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 text-white dark:text-orange text-xs font-bold uppercase tracking-widest mb-8 shadow-lg backdrop-blur-sm">
            <Rocket size={14} className="animate-pulse" />
            <span>Pronto para começar?</span>
          </div>
          
          <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Vamos tirar o seu projeto <br className="hidden md:block" />
            <span className="text-navy dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-orange dark:to-amber-300">
              do papel hoje?
            </span>
          </h2>
          
          <p className="font-sans text-lg md:text-xl text-white/90 dark:text-gray-300 font-light leading-relaxed max-w-2xl mx-auto mb-10">
            A tecnologia não tem de ser um obstáculo. Transforme a sua visão num negócio digital rentável, autónomo e profissional.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              href="/orcamento" 
              variant="primary" 
              className="px-10 py-4 text-lg w-full sm:w-auto shadow-xl hover:shadow-2xl group 
              !bg-white !text-orange hover:!bg-white/90 
              dark:!bg-orange dark:!text-white dark:hover:!bg-orange/90 dark:shadow-[0_0_25px_rgba(255,85,0,0.4)] dark:hover:shadow-[0_0_40px_rgba(255,85,0,0.6)] dark:border-transparent"
            >
              Pedir Orçamento Gratuito
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              href="/portfolio" 
              variant="outline-white" 
              className="px-8 py-4 text-lg w-full sm:w-auto 
              hover:bg-white/10 
              dark:border-white/20 dark:text-gray-300 dark:hover:text-white dark:hover:border-white/50 dark:hover:bg-white/5 dark:hover:shadow-none"
            >
              Ver resultados
            </Button>
          </div>

          <p className="mt-6 text-sm text-white/80 dark:text-gray-500">
            Resposta garantida em menos de 24h úteis.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CallToAction;