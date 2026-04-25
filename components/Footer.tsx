import React, { useState } from 'react';
import { Instagram, Linkedin, Mail, ArrowRight, MapPin, Phone, Send, ExternalLink, Cookie, Facebook, Clock, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
    alert('Obrigado! O Checklist foi enviado para o seu email (Demo).');
  };

  const openCookieSettings = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.dispatchEvent(new Event('open-cookie-banner'));
  };

  return (
    <footer className="bg-navy text-white pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-white/5">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 bg-origami-pattern opacity-[0.03] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="text-3xl font-bold font-heading text-white">AG<span className="text-orange">.</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Web Design estratégico e desenvolvimento focado em resultados. Ajudo empresas a construírem a sua autonomia digital.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange hover:text-white transition-all duration-300 transform hover:-translate-y-1" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange hover:text-white transition-all duration-300 transform hover:-translate-y-1" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange hover:text-white transition-all duration-300 transform hover:-translate-y-1" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange hover:text-white transition-all duration-300 transform hover:-translate-y-1" aria-label="TikTok">
                 {/* Custom SVG for TikTok */}
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                 </svg>
              </a>
              <a href="mailto:web@agwebcraft.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange hover:text-white transition-all duration-300 transform hover:-translate-y-1" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 flex items-center">
              Navegação <div className="h-px w-8 bg-orange ml-3"></div>
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Início', href: '/' },
                { label: 'Portfólio', href: '/portfolio' },
                { label: 'Blog & Insights', href: '/blog' },
                { label: 'Perguntas Frequentes', href: '/faq' },
                { label: 'Pedir Orçamento', href: '/orcamento' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-gray-400 hover:text-orange transition-colors flex items-center group text-sm">
                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 flex items-center">
              Serviços <div className="h-px w-8 bg-orange ml-3"></div>
            </h3>
            <ul className="space-y-3">
              {[
                'Websites Institucionais',
                'Lojas Online (E-commerce)',
                'Landing Pages',
                'SEO & Otimização',
                'Consultoria Digital',
              ].map((service) => (
                <li key={service}>
                  <Link to="/servicos" className="text-gray-400 hover:text-orange transition-colors flex items-center group text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 mr-2 group-hover:bg-orange transition-colors"></span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: LEAD MAGNET (Converted from Newsletter) */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6 flex items-center">
              Oferta Gratuita <div className="h-px w-8 bg-orange ml-3"></div>
            </h3>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-4">
              <p className="text-white font-bold text-sm mb-2 flex items-center">
                <Download size={16} className="text-orange mr-2" />
                Checklist SEO 2025
              </p>
              <p className="text-gray-400 text-xs mb-4">
                Baixe o guia com os 10 passos essenciais para o seu site aparecer no Google.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="relative">
                <input 
                  type="email" 
                  placeholder="Seu melhor email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-all placeholder-gray-500"
                  required
                />
                <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 text-orange hover:text-white p-1.5 hover:bg-orange rounded-md transition-all">
                  <ArrowRight size={14} />
                </button>
              </form>
            </div>

            <div className="space-y-2 text-xs text-gray-500">
              <div className="flex items-center">
                <MapPin size={12} className="mr-2 text-orange flex-shrink-0" /> Chamusca, Santarém, Portugal
              </div>
              <div className="flex items-center">
                <Phone size={12} className="mr-2 text-orange flex-shrink-0" /> +351 912 345 678
              </div>
              <div className="flex items-center">
                 <Mail size={12} className="mr-2 text-orange flex-shrink-0" /> web@agwebcraft.com
              </div>
              <div className="flex items-start pt-1 border-t border-white/10 mt-1">
                 <div className="mr-2 text-orange mt-0.5 flex-shrink-0"><Clock size={12} /></div>
                 <div>
                   <span className="block text-gray-400">Seg-Sáb: 13h - 17h / Dom: 14h - 17h</span>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} AG Webcraft. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/termos" className="hover:text-white transition-colors">Termos de Serviço</Link>
            <Link to="/privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link>
            <button 
              type="button" 
              onClick={openCookieSettings} 
              className="hover:text-white transition-colors flex items-center cursor-pointer"
            >
               <Cookie size={12} className="mr-1.5"/> Definições de Cookies
            </button>
            <a 
              href="https://www.livroreclamacoes.pt" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center hover:text-white transition-colors border border-gray-700 rounded px-2 py-1 hover:border-white/50"
            >
              <ExternalLink size={12} className="mr-1.5" />
              Livro de Reclamações
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;