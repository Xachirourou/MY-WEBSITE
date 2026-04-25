import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import ScrollReveal from './ScrollReveal';
import { ArrowRight, Calendar } from 'lucide-react';
import Button from './Button';

const LatestPosts: React.FC = () => {
  // Get the 3 most recent posts
  const recentPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-24 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-lightblue font-bold tracking-wider uppercase text-sm mb-2 block">Blog & Insights</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white">
                Conhecimento para crescer
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">
                Partilho artigos sobre estratégia, design e tecnologia para ajudar o seu negócio a prosperar no digital.
              </p>
            </div>
            <Button href="/blog" variant="outline-navy" className="hidden md:inline-flex">
              Ver todos os artigos
            </Button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post, index) => (
            <ScrollReveal key={post.id} delay={index * 150} animation="fade-up">
              <Link to={`/blog/${post.id}`} className="group block h-full">
                <article className="h-full flex flex-col bg-white dark:bg-slate-800 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700">
                  <div className="relative w-full h-56 overflow-hidden">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-3 space-x-2">
                      <span className="font-bold text-orange uppercase">{post.category}</span>
                      <span>•</span>
                      <span className="flex items-center"><Calendar size={12} className="mr-1"/> {post.date}</span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-3 group-hover:text-orange transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center text-navy dark:text-white font-bold text-sm group-hover:translate-x-2 transition-transform duration-300 mt-auto">
                      Ler Artigo <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                </article>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Button href="/blog" variant="outline-navy" className="w-full">
            Ver todos os artigos
          </Button>
        </div>

      </div>
    </section>
  );
};

export default LatestPosts;