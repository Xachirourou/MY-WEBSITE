import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  // Fallback state if image doesn't exist
  const [imgError, setImgError] = useState(false);
  const fallbackImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop";

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-white dark:from-slate-900 dark:to-slate-950 relative overflow-hidden transition-colors duration-300">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-slate-700 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange/5 dark:bg-orange/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <ScrollReveal animation="slide-right">
              <div className="relative">
                {/* Back decorative Box */}
                <div className="absolute -top-6 -left-6 w-full h-full border-2 border-orange/20 rounded-lg z-0"></div>
                
                <div className="relative overflow-hidden rounded-lg shadow-2xl group">
                  <img 
                    src={imgError ? fallbackImage : "/alexandre.jpg"}
                    onError={() => setImgError(true)}
                    alt="Retrato de Alexandre Godinho" 
                    className="w-full h-[550px] object-cover relative z-10 transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-8 right-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-6 rounded-lg shadow-lg z-30 max-w-xs border-l-4 border-orange">
                    <p className="font-heading font-bold text-navy dark:text-white text-lg mb-1">Acompanhamento Real</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Trabalho diretamente consigo, sem intermediários.</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <ScrollReveal animation="fade-up" delay={200}>
              <span className="text-orange font-bold tracking-wider uppercase text-sm mb-4 block">Quem Sou Eu</span>
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-navy dark:text-white mb-8 leading-tight">
                Não precisa de fazer esta jornada digital <span className="text-orange/80">sozinho.</span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-up" delay={400}>
              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Sei que o mundo digital pode ser intimidante. Algoritmos que mudam, tecnologias que evoluem e a pressão constante para "estar online".
                </p>
                <p>
                  O meu trabalho como freelancer é ser o contrapeso a esse caos. Acredito na simplicidade e na relação direta. O meu método baseia-se em três pilares:
                </p>
                
                <ul className="space-y-4 my-8">
                  <li className="flex items-start">
                    <div className="mt-1.5 min-w-[20px] h-[20px] rounded-full border border-orange flex items-center justify-center mr-3">
                      <div className="w-2.5 h-2.5 bg-orange rounded-full"></div>
                    </div>
                    <span><strong className="text-navy dark:text-white">Clareza:</strong> Sem tecniquês. Falo a sua língua.</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1.5 min-w-[20px] h-[20px] rounded-full border border-orange flex items-center justify-center mr-3">
                      <div className="w-2.5 h-2.5 bg-orange rounded-full"></div>
                    </div>
                    <span><strong className="text-navy dark:text-white">Estrutura:</strong> Design com propósito, não apenas bonito.</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1.5 min-w-[20px] h-[20px] rounded-full border border-orange flex items-center justify-center mr-3">
                      <div className="w-2.5 h-2.5 bg-orange rounded-full"></div>
                    </div>
                    <span><strong className="text-navy dark:text-white">Parceria:</strong> O seu projeto é tratado como se fosse meu.</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={600}>
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-slate-700">
                <Link to="/sobre" className="inline-flex items-center px-6 py-3 bg-navy dark:bg-slate-700 text-white rounded hover:bg-orange dark:hover:bg-orange transition-colors duration-300 font-semibold shadow-lg shadow-navy/20 hover:shadow-orange/20">
                  Conheça a minha história
                  <ChevronRight size={18} className="ml-2" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;