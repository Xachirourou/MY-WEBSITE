import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import Button from '../components/Button';
import { ArrowLeft, Calendar, User, Layers, Quote } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import NotFound from './NotFound';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const project = PROJECTS.find(p => p.id === Number(id));

  // Scroll to top when component mounts or id changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <NotFound />;

  // Determine next project for navigation
  const currentIndex = PROJECTS.findIndex(p => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen pt-24 transition-colors duration-300">
      {/* Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link to="/portfolio" className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-navy dark:hover:text-white transition-colors group">
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Portfólio
        </Link>
      </div>

      {/* Hero Image */}
      <div className="w-full h-[50vh] min-h-[400px] relative overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover animate-page-enter"
          // Hero image is eager loaded by default, which is correct
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white">
          <div className="max-w-7xl mx-auto">
            <span className="bg-orange text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="font-heading font-bold text-4xl md:text-6xl mb-2 shadow-sm">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            <ScrollReveal animation="fade-up">
              <h2 className="font-heading font-bold text-2xl text-navy dark:text-white mb-6">Sobre o Projeto</h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-12">
                {project.description}
              </p>

              {/* Stats Grid */}
              {project.stats && project.stats.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="bg-lightgray dark:bg-slate-800 p-6 rounded-xl text-center border border-gray-200 dark:border-slate-700 transition-colors duration-300">
                      <span className="block text-3xl font-bold text-orange mb-1">{stat.value}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">{stat.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-12 mb-16">
                {project.challenge && (
                  <div className="bg-lightgray/50 dark:bg-slate-800/50 p-8 rounded-xl border-l-4 border-orange transition-colors duration-300">
                    <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4">O Desafio</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}
                
                {project.solution && (
                  <div>
                    <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4">A Solução</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>

              {/* Gallery Section */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="mb-16">
                  <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-6">Galeria do Projeto</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.gallery.map((imgUrl, idx) => (
                      <div key={idx} className={`rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all ${idx === 0 ? 'md:col-span-2' : ''}`}>
                         <img 
                           src={imgUrl} 
                           alt={`Detalhe do projeto ${project.title} - ${idx + 1}`} 
                           loading="lazy"
                           className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                         />
                      </div>
                    ))}
                  </div>
                </div>
              )}

               {/* Project Testimonial */}
               {project.testimonial && (
                <div className="bg-navy p-10 rounded-2xl text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Quote size={80} />
                  </div>
                  <blockquote className="relative z-10">
                    <p className="font-heading text-xl italic leading-relaxed mb-6">
                      "{project.testimonial.text}"
                    </p>
                    <footer>
                      <strong className="block text-orange">{project.testimonial.author}</strong>
                      <span className="text-gray-400 text-sm">{project.testimonial.role}</span>
                    </footer>
                  </blockquote>
                </div>
               )}

            </ScrollReveal>
          </div>

          {/* Sidebar Info */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <ScrollReveal animation="slide-left" delay={200}>
                <div className="bg-lightgray dark:bg-slate-800 p-8 rounded-xl border border-transparent dark:border-slate-700 transition-colors duration-300">
                  <h3 className="font-heading font-bold text-lg text-navy dark:text-white mb-6 border-b border-gray-300 dark:border-slate-600 pb-4">
                    Detalhes do Projeto
                  </h3>
                  
                  <div className="space-y-6">
                    {project.client && (
                      <div className="flex items-start">
                        <User className="w-5 h-5 text-orange mt-1 mr-3" />
                        <div>
                          <span className="block text-xs uppercase text-gray-500 dark:text-gray-400 font-bold tracking-wider">Cliente</span>
                          <span className="text-navy dark:text-white font-medium">{project.client}</span>
                        </div>
                      </div>
                    )}
                    
                    {project.year && (
                      <div className="flex items-start">
                        <Calendar className="w-5 h-5 text-orange mt-1 mr-3" />
                        <div>
                          <span className="block text-xs uppercase text-gray-500 dark:text-gray-400 font-bold tracking-wider">Ano</span>
                          <span className="text-navy dark:text-white font-medium">{project.year}</span>
                        </div>
                      </div>
                    )}
                    
                    {project.services && (
                      <div className="flex items-start">
                        <Layers className="w-5 h-5 text-orange mt-1 mr-3" />
                        <div>
                          <span className="block text-xs uppercase text-gray-500 dark:text-gray-400 font-bold tracking-wider">Serviços</span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {project.services.map((service, idx) => (
                              <span key={idx} className="bg-white dark:bg-slate-700 px-2 py-1 rounded text-xs text-gray-600 dark:text-gray-200 border border-gray-200 dark:border-slate-600">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-10 pt-6 border-t border-gray-300 dark:border-slate-600">
                    <Button href="/contacto" variant="primary" className="w-full text-center justify-center">
                      Quero um projeto assim
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Project Navigation Footer */}
      <div className="bg-navy py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-white">
            <Link 
              to={`/portfolio/${prevProject.id}`}
              className="flex flex-col items-start group max-w-[45%]"
            >
              <span className="text-gray-400 text-xs uppercase tracking-widest mb-1 group-hover:text-orange transition-colors">Anterior</span>
              <span className="font-heading font-bold text-lg md:text-xl truncate w-full text-left group-hover:translate-x-2 transition-transform duration-300">
                {prevProject.title}
              </span>
            </Link>
            
            <div className="h-12 w-px bg-white/20 mx-4"></div>

            <Link 
              to={`/portfolio/${nextProject.id}`}
              className="flex flex-col items-end group max-w-[45%]"
            >
              <span className="text-gray-400 text-xs uppercase tracking-widest mb-1 group-hover:text-orange transition-colors">Próximo</span>
              <span className="font-heading font-bold text-lg md:text-xl truncate w-full text-right group-hover:-translate-x-2 transition-transform duration-300">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;