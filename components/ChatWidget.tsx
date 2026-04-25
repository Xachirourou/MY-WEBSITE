import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MessageSquare, X, Send, Sparkles, ChevronRight, User, Bot, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Message {
  text: string;
  isUser: boolean;
  type?: 'text' | 'action';
  actionLink?: string;
  actionText?: string;
}

interface KnowledgeItem {
  id: string;
  keywords: string[];
  response: string;
  link?: string;
  linkText?: string;
  priority?: number; // Higher priority breaks ties
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Olá! 👋 Sou o Mini Alex. Conheço todo o trabalho do Alexandre de uma ponta à outra. Pergunte-me sobre preços, serviços de web design ou sobre o nosso processo de trabalho!", isUser: false }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen, scrollToBottom]);

  // --- COMPREHENSIVE KNOWLEDGE BASE ---
  const knowledgeBase: KnowledgeItem[] = [
    // --- IDENTITY & PHILOSOPHY ---
    {
      id: 'identity',
      keywords: ['quem és', 'teu nome', 'quem é o alexandre', 'sobre ti', 'quem sou', 'mini alex', 'bot', 'criador'],
      response: "Eu sou o **Mini Alex**, a versão digital do Alexandre Godinho. O Alexandre 'Real' é um Web Strategist que não vende apenas sites, mas sim autonomia digital. Ele foca-se em três pilares: **Clareza** (sem tecniquês), **Estrutura** (design com propósito) e **Parceria** (trabalho direto, sem intermediários).",
      link: '/sobre',
      linkText: 'Conhecer a Filosofia'
    },
    {
      id: 'location',
      keywords: ['onde', 'localização', 'morada', 'escritório', 'zona', 'país', 'cidade', 'chamusca', 'santarem'],
      response: "A base de operações é na **Chamusca, Santarém**, Portugal. No entanto, o escritório é o mundo digital: trabalhamos remotamente com clientes de qualquer lugar.",
      priority: 5
    },
    {
      id: 'contact',
      keywords: ['contacto', 'email', 'telefone', 'telemóvel', 'ligar', 'falar', 'reunião', 'agendar', 'duvida', 'falar com humano'],
      response: "Pode contactar o Alexandre diretamente via email (**web@agwebcraft.com**) ou telefone (**+351 912 345 678**). O horário de atendimento é de Seg-Sáb das 13h às 17h e Dom das 14h às 17h.",
      link: '/contacto',
      linkText: 'Página de Contactos',
      priority: 10
    },

    // --- SERVICES: WEBSITES ---
    {
      id: 'website_general',
      keywords: ['site', 'website', 'página', 'institucional', 'empresa', 'online', 'fazer um site', 'presença digital'],
      response: "Criamos websites institucionais que transmitem autoridade. Não usamos templates prontos. Cada site é desenhado exclusivamente para o seu negócio, é rápido, seguro e inclui formação para que possa gerir os conteúdos depois.",
      link: '/servicos',
      linkText: 'Ver Serviço de Websites',
      priority: 8
    },
    {
      id: 'website_price',
      keywords: ['preço site', 'custo site', 'valor site', 'quanto custa um site', 'orçamento site', 'preço website'],
      response: "O plano **Website Pro** começa nos **850€** (pagamento único) e inclui até 6 páginas, blog e SEO base. Para algo mais simples como uma **Landing Page**, o valor começa nos **450€**.",
      link: '/orcamento',
      linkText: 'Pedir Orçamento Exato',
      priority: 9
    },

    // --- SERVICES: E-COMMERCE ---
    {
      id: 'ecommerce_general',
      keywords: ['loja', 'online', 'vender', 'e-commerce', 'ecommerce', 'shop', 'produtos', 'pagamentos', 'carrinho'],
      response: "Desenvolvemos lojas online focadas em vendas. Usamos plataformas robustas (como Shopify ou soluções à medida) que incluem gestão de stocks, pagamentos automáticos (MBWAY, Visa) e cálculo de portes.",
      link: '/servicos',
      linkText: 'Ver Serviço E-Commerce',
      priority: 8
    },
    {
      id: 'ecommerce_price',
      keywords: ['preço loja', 'custo loja', 'valor loja', 'quanto custa uma loja', 'orçamento ecommerce'],
      response: "Uma Loja Online completa começa, por norma, nos **1200€**. Este valor é um investimento único que inclui configuração de pagamentos, produtos ilimitados e formação de gestão.",
      link: '/orcamento',
      linkText: 'Simular Orçamento',
      priority: 9
    },

    // --- SERVICES: SEO & STRATEGY ---
    {
      id: 'seo',
      keywords: ['seo', 'google', 'aparecer', 'ranking', 'pesquisa', 'primeira página', 'visibilidade', 'motor de busca'],
      response: "Não basta ter um site, é preciso ser encontrado. O nosso serviço de SEO otimiza a estrutura técnica e o conteúdo. Temos um **SEO Starter Pack** por **200€** para auditoria e otimização inicial.",
      link: '/servicos',
      linkText: 'Ver Serviços SEO'
    },
    {
      id: 'consulting',
      keywords: ['consultoria', 'ajuda', 'estratégia', 'dúvidas', 'auditoria', 'sessão', 'aconselhamento', 'mentor'],
      response: "Se não sabe por onde começar, oferecemos sessões de Consultoria Estratégica (**75€/sessão**) para definir o caminho, ou Auditorias UX/UI completas (**150€**) para analisar o seu site atual.",
    },

    // --- PORTFOLIO & PROJECTS ---
    {
      id: 'portfolio_general',
      keywords: ['portfolio', 'portfólio', 'trabalhos', 'exemplos', 'projetos', 'feitos', 'clientes'],
      response: "Temos orgulho no nosso 'artesanato digital'. Desde o e-commerce do **Atelier Botânico**, passando pelo site institucional da **Prime Finance** ou o sistema de reservas do restaurante **Mar & Sal**.",
      link: '/portfolio',
      linkText: 'Ver Portfólio Completo'
    },
    {
      id: 'atelier_botanico',
      keywords: ['atelier', 'botanico', 'flores', 'botânico'],
      response: "O projeto **Atelier Botânico** foi um desafio de E-commerce onde aumentámos as vendas em 45% com um design minimalista focado na fotografia e experiência de compra.",
      link: '/portfolio/1',
      linkText: 'Ver Projeto Atelier'
    },

    // --- TECHNICAL & PROCESS ---
    {
      id: 'maintenance',
      keywords: ['manutenção', 'alojamento', 'hosting', 'servidor', 'atualizar', 'segurança', 'mensal', 'suporte'],
      response: "A manutenção custa desde **35€/mês**. Inclui alojamento em servidores rápidos (nacionais ou internacionais conforme o projeto), backups diários, emails profissionais e atualizações de segurança.",
      priority: 6
    },
    {
      id: 'payment_terms',
      keywords: ['pagamento', 'pagar', 'condições', 'fases', 'sinal', 'dinheiro'],
      response: "O nosso modelo padrão é: **50% na adjudicação** (para iniciar) e os restantes **50% na entrega final**, antes da publicação. Para projetos maiores, podemos parcelar.",
      priority: 7
    },
    {
      id: 'technology_stack',
      keywords: ['tecnologia', 'wordpress', 'react', 'código', 'plataforma', 'shopify', 'linguagem', 'programação', 'ferramentas'],
      response: "Não nos limitamos a uma ferramenta. Usamos **React/Vite** e **Tailwind CSS** para alta performance e aplicações web, **Shopify** para e-commerce robusto, e **WordPress** quando o foco é gestão editorial simples.",
    },
    {
      id: 'warranty',
      keywords: ['garantia', 'suporte', 'problemas', 'erro', 'bug', 'avaria'],
      response: "Todos os projetos têm uma **garantia de 30 dias** após a entrega. Qualquer erro técnico ou bug que apareça nesse período é corrigido gratuitamente.",
    },

    // --- PERSONAL & HOBBIES ---
    {
      id: 'hobbies',
      keywords: ['café', 'coffee', 'jogos', 'gaming', 'gamer', 'hobbies', 'pessoal', 'livres', 'lazer', 'jogar', 'lol', 'cod', 'fotografia'],
      response: "Quando não está a programar, o Alexandre é um entusiasta de **café de especialidade** (essencial!) e dedica-se ao **Gaming Competitivo**. Jogos de estratégia e reflexos rápidos ajudam a manter a mente afiada para resolver problemas complexos.",
      link: '/sobre',
      linkText: 'Lado Pessoal'
    },
    
    // --- LEGAL ---
    {
      id: 'legal',
      keywords: ['termos', 'privacidade', 'rgpd', 'dados', 'cookies', 'reclamações', 'legal', 'livro'],
      response: "Transparência total: Cumprimos o RGPD. Pode consultar a Política de Privacidade e Termos no rodapé. Também dispomos de Livro de Reclamações Eletrónico.",
      link: '/privacidade',
      linkText: 'Ler Privacidade'
    }
  ];

  // Helper to normalize text (remove accents, lowercase)
  const normalize = (text: string) => {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  };

  // Logic to find best match using scoring
  const findResponse = (userInput: string): { response: string, link?: string, linkText?: string } => {
    const normalizedInput = normalize(userInput);
    
    // Split input into meaningful tokens (ignore small words)
    const tokens = normalizedInput.split(/\s+/).filter(t => t.length > 2);
    
    let bestMatch: KnowledgeItem | null = null;
    let highestScore = 0;

    knowledgeBase.forEach(item => {
      let score = 0;
      
      // Check for exact keyword matches
      item.keywords.forEach(keyword => {
        const normKeyword = normalize(keyword);
        
        // Exact match of keyword phrase in input
        if (normalizedInput.includes(normKeyword)) {
          // Weight: Longer keywords (phrases) are worth more
          score += 4 + (normKeyword.split(' ').length * 2);
        }
        
        // Token overlapping
        tokens.forEach(token => {
            if (normKeyword.includes(token)) {
                score += 1;
            }
        });
      });

      // Apply priority bonus if exists
      if (item.priority) score += item.priority;

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    });

    // Threshold for accepting a match (prevents random guesses)
    if (bestMatch && highestScore >= 3) {
      return {
        response: (bestMatch as KnowledgeItem).response,
        link: (bestMatch as KnowledgeItem).link,
        linkText: (bestMatch as KnowledgeItem).linkText
      };
    }

    // Default fallback
    return {
      response: "Essa é uma pergunta interessante, mas talvez um pouco específica demais para o meu sistema atual. 🤔 Recomendo enviar uma mensagem direta ao Alexandre para esclarecer.",
      link: '/contacto',
      linkText: 'Enviar Email'
    };
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isUser: true }]);
    setInput("");
    setIsTyping(true);

    // Process Response with simple delay simulation
    setTimeout(() => {
      const result = findResponse(userMsg);
      
      setIsTyping(false);
      setMessages(prev => [...prev, { text: result.response, isUser: false }]);
      
      if (result.link) {
        setTimeout(() => {
           setMessages(prev => [...prev, { 
             text: "Quer saber mais detalhes?", 
             isUser: false, 
             type: 'action', 
             actionLink: result.link, 
             actionText: result.linkText || "Ver Detalhes" 
           }]);
        }, 600);
      }
    }, 1200);
  };

  const handleLinkClick = (path: string) => {
      setIsOpen(false);
      navigate(path);
  };

  // Helper to render text with bold markdown-like syntax (**text**)
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-bold text-navy dark:text-orange">{part.slice(2, -2)}</strong>;
        }
        return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end font-sans">
      {/* Chat Window */}
      <div 
        className={`bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 w-80 sm:w-96 mb-4 overflow-hidden transition-all duration-300 origin-bottom-right flex flex-col ${
          isOpen ? 'opacity-100 scale-100 translate-y-0 h-[550px]' : 'opacity-0 scale-95 translate-y-10 pointer-events-none hidden h-0'
        }`}
      >
        {/* Header */}
        <div className="bg-navy p-4 flex justify-between items-center text-white shrink-0 shadow-md relative z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <Sparkles size={18} className="text-orange" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-navy rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="font-bold font-heading block text-sm">Mini Alex</span>
              <span className="text-xs text-gray-300 flex items-center">
                 Online • Base de Conhecimento V2.5
              </span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:text-orange transition-colors p-1 hover:bg-white/10 rounded-lg">
            <X size={20} />
          </button>
        </div>
        
        {/* Messages Area */}
        <div className="flex-grow overflow-y-auto p-4 bg-gray-50 dark:bg-slate-900 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              {!msg.isUser && (
                 <div className="w-8 h-8 rounded-full bg-navy/10 dark:bg-white/10 flex items-center justify-center mr-2 flex-shrink-0 self-end mb-1">
                   <Bot size={16} className="text-navy dark:text-white" />
                 </div>
              )}
              
              <div className="max-w-[85%]">
                {msg.type !== 'action' && (
                    <div className={`p-3 text-sm leading-relaxed ${
                    msg.isUser 
                        ? 'bg-orange text-white rounded-2xl rounded-tr-none shadow-md' 
                        : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 rounded-2xl rounded-tl-none shadow-sm'
                    }`}>
                    {renderText(msg.text)}
                    </div>
                )}
                
                {/* Action Button */}
                {msg.type === 'action' && msg.actionLink && (
                  <button 
                    onClick={() => handleLinkClick(msg.actionLink!)}
                    className="mt-1 inline-flex items-center bg-navy dark:bg-slate-700 text-white text-xs font-bold px-4 py-3 rounded-xl hover:bg-navy/90 dark:hover:bg-slate-600 hover:-translate-y-0.5 transition-all shadow-md w-full justify-between group border-l-4 border-orange"
                  >
                    <span>{msg.actionText}</span> <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                  </button>
                )}
              </div>

               {msg.isUser && (
                 <div className="w-8 h-8 rounded-full bg-orange/10 flex items-center justify-center ml-2 flex-shrink-0 self-end mb-1">
                   <User size={16} className="text-orange" />
                 </div>
              )}
            </div>
          ))}
          
          {isTyping && (
             <div className="flex justify-start animate-fade-in">
               <div className="w-8 h-8 rounded-full bg-navy/10 dark:bg-white/10 flex items-center justify-center mr-2 flex-shrink-0 self-end mb-1">
                   <Bot size={16} className="text-navy dark:text-white" />
               </div>
               <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700 flex gap-2 shrink-0 relative z-20">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte sobre serviços, preços..."
            className="flex-grow px-4 py-3 text-sm border border-gray-200 dark:border-slate-600 rounded-xl focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange bg-gray-50 dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-900 dark:text-white transition-colors"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-orange text-white p-3 rounded-xl hover:bg-orange/90 transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-orange/20"
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* Toggle Button */}
      <div className="relative group">
         {/* Tooltip */}
         <div className={`absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 text-navy dark:text-white text-xs font-bold px-3 py-2 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-gray-100 dark:border-slate-700 ${isOpen ? 'hidden' : 'block'}`}>
            Precisa de ajuda?
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-white dark:bg-slate-800 transform rotate-45 border-t border-r border-gray-100 dark:border-slate-700"></div>
         </div>
         
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`${isOpen ? 'bg-navy dark:bg-slate-700 rotate-90' : 'bg-orange'} text-white p-4 rounded-full shadow-[0_10px_20px_-5px_rgba(255,85,0,0.4)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center z-50`}
            aria-label="Abrir chat"
        >
            {isOpen ? <X size={24} /> : <MessageSquare size={24} fill="currentColor" />}
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;