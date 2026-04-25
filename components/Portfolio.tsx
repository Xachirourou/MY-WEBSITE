import React from 'react';
import { PROJECTS } from '../constants';
import Button from './Button';
import ScrollReveal from './ScrollReveal';
import { Link } from 'react-router-dom';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-lightgray dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-16">
            <span className="text-lightblue font-bold tracking-wider uppercase text-sm mb-2 block">Portfólio</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-4">
              O meu artesanato digital
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Projetos desenvolvidos com atenção ao detalhe e foco nos resultados dos meus clientes.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {PROJECTS.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 150} animation="fade-up">
              <Link to={`/portfolio/${project.id}`} className="block h-full">
                <div className="group relative bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border border-transparent dark:border-slate-800">
                  {/* Image Container with enforced Aspect Ratio */}
                  <div className="relative w-full h-64 overflow-hidden">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      loading="lazy" 
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Gradient overlay on image hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                       <span className="text-white font-bold border border-white px-4 py-2 rounded backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">Ver Projeto</span>
                    </div>
                  </div>
                  
                  <div className="p-6 relative bg-white dark:bg-slate-900 z-10 border-t border-gray-50 dark:border-slate-800 flex-grow transition-colors duration-300">
                    <span className="text-orange text-xs font-bold uppercase tracking-wider mb-2 block group-hover:translate-x-1 transition-transform duration-300">
                      {project.category}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-navy dark:text-white group-hover:text-orange transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  {/* Decorative border on hover */}
                  <div className="absolute inset-0 border-2 border-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg z-20"></div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200} animation="fade-up">
          <div className="text-center">
            <Button href="/portfolio" variant="secondary">
              Ver todos os projetos
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Portfolio;