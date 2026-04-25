import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { Monitor, ShoppingBag, LayoutTemplate, BarChart, ChevronRight, ChevronLeft, Send, CheckCircle, AlertCircle, Server, Users, Search, Sparkles, Box, Wrench, ArrowDownCircle, HelpCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RECAPTCHA_SITE_KEY } from '../constants';

const QuotePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [serverError, setServerError] = useState('');
  
  // Support Logic State
  const [doubtInput, setDoubtInput] = useState('');
  const [suggestion, setSuggestion] = useState<{title: string, desc: string, recommendedTypes: string[]} | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    projectTypes: [] as string[],
    budget: '',
    deadline: '',
    currentWebsite: '',
    targetAudience: '',
    competitors: '',
    discoverySource: '',
    description: '',
    name: '',
    email: '',
    company: '',
    phone: ''
  });

  const projectTypes = [
    { id: 'website', icon: Monitor, label: 'Website Institucional', desc: 'Site profissional para a sua empresa' },
    { id: 'ecommerce', icon: ShoppingBag, label: 'Loja Online', desc: 'Vender produtos na internet' },
    { id: 'landing', icon: LayoutTemplate, label: 'Landing Page', desc: 'Página de campanha ou conversão' },
    { id: 'seo', icon: BarChart, label: 'SEO & Otimização', desc: 'Melhorar ranking no Google' },
    { id: 'consulting', icon: Users, label: 'Consultoria Digital', desc: 'Estratégia ou Auditoria' },
    { id: 'maintenance', icon: Server, label: 'Manutenção', desc: 'Alojamento e suporte técnico' },
    { id: 'support', icon: Wrench, label: 'Suporte Técnico', desc: 'Resolução de problemas pontuais' },
    { id: 'other', icon: HelpCircle, label: 'Outros', desc: 'Outro tipo de projeto' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleProjectTypeToggle = (typeId: string) => {
    setFormData(prev => {
      const currentTypes = prev.projectTypes;
      let newTypes;
      if (currentTypes.includes(typeId)) {
        newTypes = currentTypes.filter(id => id !== typeId);
      } else {
        newTypes = [...currentTypes, typeId];
      }
      return { ...prev, projectTypes: newTypes };
    });
    if (errors.projectTypes) {
      setErrors(prev => ({ ...prev, projectTypes: '' }));
    }
  };

  const analyzeDoubt = () => {
    if (!doubtInput.trim()) return;
    setAnalyzing(true);
    setSuggestion(null);

    setTimeout(() => {
      const t = doubtInput.toLowerCase();
      let recs: string[] = [];
      let title = "Solução Identificada";
      let desc = "Com base na sua descrição, a melhor abordagem seria:";

      if (t.includes('vender') || t.includes('loja') || t.includes('pagamento') || t.includes('produtos')) {
        recs.push('ecommerce');
        title = "Precisa de uma Loja Online";
        desc = "Para vender produtos e aceitar pagamentos, uma plataforma E-commerce é essencial.";
      }
      else if (t.includes('google') || t.includes('aparecer') || t.includes('visibilidade') || t.includes('pesquisa')) {
        recs.push('seo');
        if (!recs.includes('ecommerce')) {
            title = "Aumente a sua Visibilidade";
            desc = "O serviço de SEO técnico é o indicado para melhorar o seu ranking no Google.";
        }
      }
      else if (t.includes('campanha') || t.includes('anuncio') || t.includes('ads') || t.includes('lead') || t.includes('promoção')) {
        recs.push('landing');
        title = "Foco em Conversão";
        desc = "Para campanhas específicas e captação de clientes, uma Landing Page é a ferramenta mais eficaz.";
      }
      else if (t.includes('lento') || t.includes('erro') || t.includes('bug') || t.includes('vírus') || t.includes('hack') || t.includes('segurança')) {
        recs.push('maintenance');
        recs.push('support');
        title = "Suporte e Manutenção";
        desc = "Podemos resolver os problemas técnicos do seu site atual e garantir a segurança futura.";
      }
      else if (t.includes('empresa') || t.includes('apresentar') || t.includes('serviços') || t.includes('profissional')) {
        recs.push('website');
        title = "Website Institucional";
        desc = "A melhor forma de apresentar a sua empresa e serviços com profissionalismo.";
      }
      else {
        recs.push('consulting');
        title = "Análise Personalizada";
        desc = "A sua necessidade parece específica. Recomendamos uma sessão de Consultoria para delinear a melhor estratégia.";
      }

      setSuggestion({ title, desc, recommendedTypes: recs });
      setAnalyzing(false);
    }, 1200);
  };

  const applySuggestion = () => {
    if (suggestion) {
      setFormData(prev => ({ ...prev, projectTypes: [...new Set([...prev.projectTypes, ...suggestion.recommendedTypes])] }));
      if (errors.projectTypes) setErrors(prev => ({ ...prev, projectTypes: '' }));
      setDoubtInput('');
      setSuggestion(null);
    }
  };

  const nextStep = () => {
    if (step === 1) {
       if (formData.projectTypes.length === 0) {
         setErrors(prev => ({ ...prev, projectTypes: 'Selecione pelo menos um tipo de projeto.' }));
         return;
       }
    }
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'O nome é obrigatório.';
    if (!formData.email.trim()) {
      newErrors.email = 'O email é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Por favor insira um email válido.';
    }
    if (!consent) newErrors.consent = 'É obrigatório aceitar os termos.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    
    if (validateStep3()) {
        setIsSubmitting(true);
        
        try {
             // 1. Get reCAPTCHA token
            if (!window.grecaptcha) {
                throw new Error("Erro: reCAPTCHA não carregou. Verifique a sua conexão.");
            }

            window.grecaptcha.ready(async () => {
                try {
                    const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'submit_quote' });
                    
                    // 2. Send Data + Token to Backend
                    const response = await fetch('/send_mail.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            ...formData,
                            subject: 'Pedido de Orçamento - Site', // Add explicit subject for backend
                            recaptcha_token: token
                        })
                    });

                    const result = await response.json();

                    if (response.ok && result.success) {
                        setIsSubmitted(true);
                        setIsSubmitting(false);
                        window.scrollTo(0, 0);
                    } else {
                        setServerError(result.message || 'Ocorreu um erro ao enviar. Tente novamente.');
                        setIsSubmitting(false);
                    }
                } catch (err) {
                    console.error(err);
                    setServerError('Erro técnico. Por favor envie email diretamente para web@agwebcraft.com');
                    setIsSubmitting(false);
                }
            });
        } catch (error: any) {
            setServerError(error.message);
            setIsSubmitting(false);
        }
    }
  };

  const budgetRanges = [
    '< 250€', '250€ - 500€', '500€ - 1000€', '1000€ - 2500€', '+ 2500€'
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white dark:bg-slate-900 px-4 transition-colors duration-300">
        <div className="text-center max-w-lg animate-fade-in-up">
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
            <CheckCircle size={48} />
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">Pedido Recebido!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
            Obrigado <strong>{formData.name}</strong>. Recebi o seu pedido de orçamento com sucesso.
            <br className="hidden md:block"/> Vou analisar o seu projeto e enviarei uma proposta detalhada para o seu email em breve.
          </p>
          <div className="space-x-4">
              <Button href="/" variant="primary">Voltar ao Início</Button>
              <Button href="/portfolio" variant="secondary">Ver Portfólio</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-slate-950 min-h-screen pb-20 transition-colors duration-300">
      <PageHeader 
        title="Começar Projeto" 
        subtitle="Diga-me o que precisa e receba uma proposta personalizada." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-800 transition-colors duration-300">
          
          {/* Progress Bar */}
          <div className="bg-gray-100 dark:bg-slate-800 h-2 w-full">
            <div 
              className="h-full bg-orange transition-all duration-500 ease-out-expo" 
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12" noValidate>
            
            {/* Steps Header */}
            <div className="flex justify-between items-center mb-10 text-sm font-medium text-gray-400">
              <span className={step >= 1 ? "text-navy dark:text-white font-bold" : ""}>1. Serviços</span>
              <span className={step >= 2 ? "text-navy dark:text-white font-bold" : ""}>2. Detalhes</span>
              <span className={step >= 3 ? "text-navy dark:text-white font-bold" : ""}>3. Seus Dados</span>
            </div>

            {/* Step 1: Project Type */}
            {step === 1 && (
              <div className="animate-fade-in-up">
                
                {/* Auto Support Solver Section */}
                <div className="mb-12 bg-navy dark:bg-slate-800 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden ring-4 ring-navy/10 dark:ring-slate-700/50">
                   {/* Background Decor */}
                   <div className="absolute top-0 right-0 w-64 h-64 bg-orange/20 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none"></div>
                   <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full blur-[60px] -ml-10 -mb-10 pointer-events-none"></div>
                   
                   <div className="relative z-10">
                     <div className="flex items-center mb-4">
                       <div className="bg-white/10 p-2 rounded-lg mr-3">
                         <Sparkles size={20} className="text-orange" />
                       </div>
                       <div>
                         <h3 className="font-bold text-xl font-heading">Não sabe o que escolher?</h3>
                         <p className="text-sm text-gray-300">O nosso assistente automático ajuda-o a decidir.</p>
                       </div>
                     </div>
                     
                     <div className="flex flex-col sm:flex-row gap-3">
                       <div className="relative flex-grow">
                         <input 
                           type="text" 
                           value={doubtInput}
                           onChange={(e) => setDoubtInput(e.target.value)}
                           onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), analyzeDoubt())}
                           placeholder="Ex: Quero vender roupa online e aparecer no Google..."
                           className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white text-base font-medium placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-orange/30 focus:border-orange transition-all shadow-inner"
                         />
                         <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50" />
                       </div>
                       <button 
                         type="button" 
                         onClick={analyzeDoubt} 
                         disabled={analyzing}
                         className="bg-orange hover:bg-orange/90 text-white px-8 py-4 rounded-xl font-bold text-base transition-all disabled:opacity-70 shadow-lg hover:shadow-orange/20 hover:-translate-y-0.5 whitespace-nowrap"
                       >
                         {analyzing ? 'A analisar...' : 'Encontrar Solução'}
                       </button>
                     </div>

                     {/* Suggestion Result */}
                     {suggestion && (
                       <div className="mt-6 bg-white dark:bg-slate-700 rounded-xl p-6 text-navy dark:text-white animate-fade-in shadow-lg border-l-4 border-orange">
                         <div className="flex justify-between items-start mb-4">
                           <div>
                             <h4 className="font-bold text-lg text-navy dark:text-white mb-1 flex items-center">
                               <CheckCircle size={18} className="text-green-500 mr-2" /> 
                               {suggestion.title}
                             </h4>
                             <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{suggestion.desc}</p>
                           </div>
                           <button 
                             type="button" 
                             onClick={() => setSuggestion(null)} 
                             className="text-gray-400 hover:text-red-500 p-1 hover:bg-gray-100 dark:hover:bg-slate-600 rounded transition-colors"
                           >
                             <span className="sr-only">Fechar</span>×
                           </button>
                         </div>
                         
                         <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-600 mt-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Sugestão Automática</span>
                            <button 
                              type="button" 
                              onClick={applySuggestion} 
                              className="text-sm bg-navy dark:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-navy/90 dark:hover:bg-slate-950 transition-all flex items-center shadow-md hover:shadow-lg"
                            >
                              <ArrowDownCircle size={16} className="mr-2" /> Selecionar estes serviços
                            </button>
                         </div>
                       </div>
                     )}
                   </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-2xl text-navy dark:text-white">Selecione os serviços</h2>
                  <span className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full font-bold">Passo 1 de 3</span>
                </div>
                
                {errors.projectTypes && (
                   <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 text-red-600 dark:text-red-400 rounded-xl text-sm flex items-center animate-pulse">
                     <AlertCircle size={18} className="mr-3 flex-shrink-0"/> {errors.projectTypes}
                   </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projectTypes.map((type) => {
                    const isSelected = formData.projectTypes.includes(type.id);
                    return (
                      <div 
                        key={type.id}
                        role="checkbox"
                        aria-checked={isSelected}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleProjectTypeToggle(type.id);
                          }
                        }}
                        className={`relative border-2 rounded-2xl p-5 md:p-6 cursor-pointer transition-all duration-300 select-none group focus:outline-none focus:ring-4 focus:ring-orange/30 ${
                          isSelected 
                            ? 'border-orange bg-orange/[0.03] dark:bg-orange/10 shadow-md scale-[1.02]' 
                            : 'border-gray-100 dark:border-slate-700 hover:border-orange/30 dark:hover:border-orange/30 bg-white dark:bg-slate-800 hover:shadow-sm'
                        }`}
                        onClick={() => handleProjectTypeToggle(type.id)}
                      >
                         <div className={`absolute top-4 right-4 transition-all duration-300 ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                           <div className="bg-orange text-white rounded-full p-1">
                             <CheckCircle size={16} fill="white" className="text-orange" />
                           </div>
                         </div>

                        <div className="flex items-start gap-5">
                          <div className={`p-4 rounded-2xl flex-shrink-0 transition-all duration-300 ${isSelected ? 'bg-orange text-white shadow-orange/30 shadow-lg' : 'bg-gray-50 dark:bg-slate-700 text-gray-400 dark:text-gray-400 group-hover:bg-orange/10 group-hover:text-orange dark:group-hover:text-orange'}`}>
                            <type.icon size={26} strokeWidth={1.5} />
                          </div>
                          <div>
                            <span className={`block font-bold text-lg mb-1 transition-colors ${isSelected ? 'text-navy dark:text-white' : 'text-gray-700 dark:text-gray-200'}`}>{type.label}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 leading-snug block pr-6">{type.desc}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <div className="animate-fade-in-up">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-2xl text-navy dark:text-white">Detalhes do Projeto</h2>
                  <span className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full font-bold">Passo 2 de 3</span>
                </div>
                
                <div className="mb-8">
                  <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-3">Estimativa de Investimento</label>
                  <div className="flex flex-wrap gap-3">
                    {budgetRanges.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => handleInputChange('budget', range)}
                        className={`px-5 py-3 rounded-xl border text-sm font-bold transition-all ${
                          formData.budget === range 
                            ? 'bg-navy text-white border-navy shadow-lg shadow-navy/20 transform -translate-y-1' 
                            : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-navy dark:hover:border-white hover:bg-gray-50 dark:hover:bg-slate-700'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-3">Prazo Ideal</label>
                    <select 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all focus:bg-white dark:focus:bg-slate-700"
                      value={formData.deadline}
                      onChange={(e) => handleInputChange('deadline', e.target.value)}
                    >
                      <option value="">Selecione uma opção...</option>
                      <option value="urgente">Urgente (menos de 1 mês)</option>
                      <option value="1-2meses">1 a 2 meses</option>
                      <option value="flexivel">Flexível</option>
                      <option value="indefinido">Ainda não sei</option>
                    </select>
                  </div>
                   <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-3">Website Atual (Opcional)</label>
                    <input 
                      type="text" 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange outline-none placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:bg-white dark:focus:bg-slate-700"
                      placeholder="www.oseusite.com"
                      value={formData.currentWebsite}
                      onChange={(e) => handleInputChange('currentWebsite', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-6 mb-8">
                   <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Quem é o seu público-alvo?</label>
                    <input 
                      type="text" 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange outline-none transition-all focus:bg-white dark:focus:bg-slate-700"
                      placeholder="Ex: Jovens, Empresas B2B, Mercado local..."
                      value={formData.targetAudience}
                      onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-2">
                  <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-3">Descrição / Notas Adicionais</label>
                  <textarea 
                    className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent outline-none min-h-[150px] transition-all focus:bg-white dark:focus:bg-slate-700 resize-y"
                    placeholder="Quais são os principais objetivos? Funcionalidades específicas necessárias?"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  ></textarea>
                </div>
              </div>
            )}

            {/* Step 3: Contact Info */}
            {step === 3 && (
              <div className="animate-fade-in-up">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-2xl text-navy dark:text-white">Para onde envio a proposta?</h2>
                  <span className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full font-bold">Passo 3 de 3</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Nome <span className="text-orange">*</span></label>
                    <input 
                      type="text" 
                      id="name"
                      className={`w-full p-4 bg-gray-50 dark:bg-slate-800 border rounded-xl focus:ring-2 focus:ring-orange outline-none transition-all focus:bg-white dark:focus:bg-slate-700 text-gray-900 dark:text-white ${errors.name ? 'border-red-500 bg-red-50 dark:bg-red-900/10' : 'border-gray-200 dark:border-slate-700'}`}
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      disabled={isSubmitting}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Empresa (Opcional)</label>
                    <input 
                      type="text" 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange outline-none transition-all focus:bg-white dark:focus:bg-slate-700"
                      placeholder="Nome da empresa"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Email <span className="text-orange">*</span></label>
                    <input 
                      type="email" 
                      id="email"
                      className={`w-full p-4 bg-gray-50 dark:bg-slate-800 border rounded-xl focus:ring-2 focus:ring-orange outline-none transition-all focus:bg-white dark:focus:bg-slate-700 text-gray-900 dark:text-white ${errors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/10' : 'border-gray-200 dark:border-slate-700'}`}
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      disabled={isSubmitting}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Telefone</label>
                    <input 
                      type="tel" 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange outline-none transition-all focus:bg-white dark:focus:bg-slate-700"
                      placeholder="+351..."
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-bold text-navy dark:text-gray-200 mb-2">Como nos conheceu?</label>
                    <select 
                      className="w-full p-4 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all focus:bg-white dark:focus:bg-slate-700"
                      value={formData.discoverySource}
                      onChange={(e) => handleInputChange('discoverySource', e.target.value)}
                      disabled={isSubmitting}
                    >
                      <option value="">Selecione uma opção...</option>
                      <option value="google">Pesquisa Google</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="instagram">Instagram</option>
                      <option value="indicacao">Indicação / Recomendação</option>
                      <option value="outro">Outro</option>
                    </select>
                </div>

                {/* Consent Checkbox */}
                <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                            setConsent(e.target.checked);
                            if (e.target.checked) setErrors(prev => ({ ...prev, consent: '' }));
                        }}
                        className="focus:ring-orange h-5 w-5 text-orange border-gray-300 rounded cursor-pointer"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label htmlFor="consent" className="font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        Li e aceito os <Link to="/termos" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline font-bold">Termos e Condições</Link> e a <Link to="/privacidade" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline font-bold">Política de Privacidade</Link>.
                      </label>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">Autorizo o tratamento dos meus dados para efeitos de resposta a este orçamento.</p>
                    </div>
                  </div>
                  {errors.consent && <p className="text-red-500 text-xs mt-2 flex items-center bg-red-50 dark:bg-red-900/20 p-2 rounded"><AlertCircle size={12} className="mr-1"/>{errors.consent}</p>}
                </div>

                {serverError && (
                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-300 text-sm flex items-center">
                        <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                        {serverError}
                    </div>
                )}

              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-12 flex justify-between pt-8 border-t border-gray-100 dark:border-slate-800">
              {step > 1 ? (
                <button 
                  type="button" 
                  onClick={prevStep}
                  disabled={isSubmitting}
                  className="flex items-center text-gray-500 hover:text-navy dark:text-gray-400 dark:hover:text-white font-bold transition-colors px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-50"
                >
                  <ChevronLeft size={20} className="mr-1" /> Voltar
                </button>
              ) : <div></div>}

              {step < 3 ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  className="bg-navy dark:bg-slate-800 text-white px-10 py-4 rounded-xl font-bold hover:bg-navy/90 dark:hover:bg-slate-700 transition-all flex items-center shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Continuar <ChevronRight size={20} className="ml-2" />
                </button>
              ) : (
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-orange text-white px-10 py-4 rounded-xl font-bold hover:bg-orange/90 transition-colors flex items-center shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-300 shadow-orange/20 disabled:opacity-70 disabled:cursor-not-allowed min-w-[200px] justify-center"
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="mr-2 animate-spin" /> A enviar...</>
                  ) : (
                    <>Enviar Pedido <Send size={18} className="ml-2" /></>
                  )}
                </button>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;