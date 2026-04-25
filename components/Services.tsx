import React from 'react';
import { SERVICES } from '../constants';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-900 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-16">
            <span className="text-lightblue font-bold tracking-wider uppercase text-sm mb-2 block">O que fazemos</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white">
              Soluções focadas no seu crescimento
            </h2>
            <div className="w-16 h-1 bg-orange mx-auto mt-6"></div>
          </div>
        </ScrollReveal>

        {/* Changed to Flex wrap to center the odd items nicely */}
        <div className="flex flex-wrap justify-center gap-8">
          {SERVICES.map((service, index) => (
            <div key={service.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] flex">
              <ScrollReveal delay={index * 100} animation="fade-up" className="w-full">
                <Link to="/servicos" className="block h-full">
                  <div className="group h-full p-8 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-orange/20 dark:hover:border-orange/20 transition-all duration-500 cursor-pointer relative overflow-hidden flex flex-col">
                    {/* Decorative background shape on hover */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 dark:bg-orange/10 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 scale-0 group-hover:scale-100 origin-top-right"></div>
                    
                    <div className="relative z-10 flex-grow">
                      <div className="w-14 h-14 bg-lightblue/10 dark:bg-lightblue/20 rounded-lg flex items-center justify-center mb-6 text-lightblue dark:text-blue-300 group-hover:bg-orange group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm group-hover:shadow-orange/30">
                        <service.Icon size={32} strokeWidth={1.5} />
                      </div>
                      <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4 group-hover:text-orange dark:group-hover:text-orange transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                        {service.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 pt-6 border-t border-gray-50 dark:border-slate-700 flex items-center text-orange font-bold text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      Saber mais <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;