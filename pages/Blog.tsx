import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { BLOG_POSTS } from '../constants';
import ScrollReveal from '../components/ScrollReveal';
import { Clock, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  
  const categories = ['Todos', ...Array.from(new Set(BLOG_POSTS.map(post => post.category)))];
  
  const filteredPosts = activeCategory === 'Todos' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <div className="bg-lightgray dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <PageHeader 
        title="Blog & Insights" 
        subtitle="Partilhamos conhecimento para o ajudar a navegar no mundo digital." 
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Categories Filter */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-wrap justify-center gap-4 mb-16">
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

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <ScrollReveal key={post.id} delay={index * 100} animation="fade-up">
                  <article className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col group border border-gray-100 dark:border-slate-700">
                    {/* Image */}
                    <Link to={`/blog/${post.id}`} className="block relative h-56 overflow-hidden">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-navy uppercase tracking-wider shadow-sm z-10">
                        {post.category}
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-3 space-x-2">
                        <span>{post.date}</span>
                        <span>•</span>
                        <div className="flex items-center">
                          <Clock size={12} className="mr-1" />
                          {post.readTime}
                        </div>
                      </div>

                      <h2 className="font-heading font-bold text-xl text-navy dark:text-white mb-3 line-clamp-2 group-hover:text-orange transition-colors">
                        <Link to={`/blog/${post.id}`}>
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="pt-4 border-t border-gray-100 dark:border-slate-700 flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-lightgray dark:bg-slate-700 flex items-center justify-center text-navy dark:text-white font-bold text-xs">
                            {post.author.charAt(0)}
                          </div>
                          <div className="ml-2">
                            <span className="block text-xs font-bold text-navy dark:text-white">{post.author}</span>
                          </div>
                        </div>
                        <Link to={`/blog/${post.id}`} className="text-orange hover:translate-x-1 transition-transform duration-300">
                          <ArrowRight size={20} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
              <p className="text-gray-500 dark:text-gray-400 text-lg">Não foram encontrados artigos nesta categoria.</p>
              <button 
                onClick={() => setActiveCategory('Todos')}
                className="mt-4 text-orange font-bold hover:underline"
              >
                Ver todos os artigos
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Blog;