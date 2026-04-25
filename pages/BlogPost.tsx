import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { Clock, Calendar, User, ArrowLeft, Tag, Share2 } from 'lucide-react';
import NotFound from './NotFound';
import ScrollReveal from '../components/ScrollReveal';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) return <NotFound />;

  return (
    <article className="bg-white dark:bg-slate-900 min-h-screen pt-24 transition-colors duration-300">
      {/* Breadcrumb / Back */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link to="/blog" className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-navy dark:hover:text-white transition-colors group text-sm font-medium">
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Blog
        </Link>
      </div>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <ScrollReveal animation="fade-up">
          <div className="flex items-center space-x-2 text-sm text-orange font-bold uppercase tracking-wider mb-4">
            <span>{post.category}</span>
          </div>
          
          <h1 className="font-heading font-bold text-3xl md:text-5xl text-navy dark:text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400 text-sm border-b border-gray-100 dark:border-slate-800 pb-8">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-navy dark:bg-slate-700 text-white flex items-center justify-center font-bold mr-3 text-lg">
                {post.author.charAt(0)}
              </div>
              <div>
                <span className="block font-bold text-navy dark:text-white text-sm">{post.author}</span>
                <span className="block text-xs">{post.authorRole}</span>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar size={16} className="mr-2" />
              {post.date}
            </div>
            <div className="flex items-center">
              <Clock size={16} className="mr-2" />
              {post.readTime}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Featured Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <ScrollReveal animation="fade-up" delay={100}>
          <div className="aspect-w-16 aspect-h-8 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <ScrollReveal animation="fade-up" delay={200}>
          {/* Using Tailwind Typography plugin prose class with dark mode support */}
          <div 
            className="prose prose-lg prose-navy dark:prose-invert hover:prose-a:text-orange prose-headings:font-heading prose-headings:font-bold prose-img:rounded-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content as string }}
          />

          {/* Tags & Share */}
          <div className="mt-16 pt-8 border-t border-gray-100 dark:border-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="flex flex-wrap gap-2">
                {post.tags?.map(tag => (
                  <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full bg-lightgray dark:bg-slate-800 text-xs font-medium text-gray-600 dark:text-gray-300 border border-transparent dark:border-slate-700">
                    <Tag size={12} className="mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              <button className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-navy dark:hover:text-white transition-colors">
                <Share2 size={18} className="mr-2" />
                <span className="font-medium text-sm">Partilhar artigo</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Related Posts Navigation (Simple Previous/Next for now or Random) */}
      <div className="bg-lightgray dark:bg-slate-950 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl text-navy dark:text-white">Continue a ler</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3).map((relatedPost) => (
              <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`} className="group bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all border border-transparent dark:border-slate-800">
                <div className="h-40 overflow-hidden">
                  <img src={relatedPost.imageUrl} alt={relatedPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-orange uppercase mb-2 block">{relatedPost.category}</span>
                  <h4 className="font-heading font-bold text-navy dark:text-white group-hover:text-orange transition-colors">{relatedPost.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;