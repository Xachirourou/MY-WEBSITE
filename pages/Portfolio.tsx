import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { PROJECTS } from '../constants';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';

const PortfolioPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  
  // Derive unique categories from projects data
  const categories = ['Todos', ...Array.from(new Set(PROJECTS.map(project => project.category)))];
  
  const filteredProjects = activeCategory === 'Todos' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category === activeCategory);

  return (
    <div className="bg-lightgray dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <PageHeader 
        title="Portfólio" 
        subtitle="Uma seleção do meu trabalho de artesanato digital." 
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Categories Filter */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`px-6 py-2 rounded-full text-sm font-semibold shadow-sm transition-all duration-300 focus:outline-none transform hover:-translate-y-1 ${
                    activeCategory === category 
                      ? 'bg-navy text-white shadow-md' 
                      : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-200 hover:text-orange dark:hover:text-orange'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredProjects.map((project, index) => (
                <ScrollReveal key={project.id} delay={index * 100} animation="fade-up">
                  <Link to={`/portfolio/${project.id}`} className="block h-full">
                    <div className="group relative bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-full flex flex-col border border-transparent dark:border-slate-700">
                      <div className="relative w-full h-64 overflow-hidden">
                        <img 
                          src={project.imageUrl} 
                          alt={project.title} 
                          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                          <span className="text-white font-bold text-lg border-2 border-orange px-6 py-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-navy/50 backdrop-blur-sm">Ver Detalhes</span>
                        </div>
                      </div>
                      <div className="p-6 flex-grow relative bg-white dark:bg-slate-900 z-20 border-t border-gray-50 dark:border-slate-700 transition-colors duration-300">
                        <span className="text-orange text-xs font-bold uppercase tracking-wider mb-2 block group-hover:translate-x-1 transition-transform duration-300">
                          {project.category}
                        </span>
                        <h3 className="font-heading font-bold text-xl text-navy dark:text-white group-hover:text-orange transition-colors">
                          {project.title}
                        </h3>
                        {project.description && (
                          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 line-clamp-2">
                            {project.description}
                          </p>
                        )}
                      </div>
                      
                      {/* Decorative border on hover */}
                      <div className="absolute inset-0 border-2 border-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg z-30"></div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              Não foram encontrados projetos nesta categoria.
            </div>
          )}

          {/* View All / Status */}
          <ScrollReveal delay={200} animation="fade-up">
            <div className="text-center mt-16">
              <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
                A mostrar {filteredProjects.length} de {PROJECTS.length} projetos
              </p>
              
              {activeCategory !== 'Todos' && (
                <Button variant="secondary" onClick={() => setActiveCategory('Todos')}>
                  Ver Todos os Projetos
                </Button>
              )}
            </div>
          </ScrollReveal>

        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 py-20 text-center transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal animation="fade-up">
            <h2 className="font-heading font-bold text-3xl text-navy dark:text-white mb-6">Gostou do que viu?</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
              Cada projeto é único, tal como o seu negócio deve ser. Vamos criar algo especial para si?
            </p>
            <Button href="/contacto" variant="primary">
              Iniciar o meu projeto
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;