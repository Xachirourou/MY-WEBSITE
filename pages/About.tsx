import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import CountUp from '../components/CountUp';
import { Layers, Heart, Lightbulb, Code, PenTool, BarChart, Coffee, Gamepad2, BookOpen, CheckCircle, Target, Cpu, Crosshair, Thermometer, Droplets, Brain, Database, Wifi, Download, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  
  // Interactive States
  const [gameMode, setGameMode] = useState(false);
  const [coffeeMode, setCoffeeMode] = useState(false);
  const [learnMode, setLearnMode] = useState(false);

  const fallbackImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop";

  // Helper for keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
      <PageHeader 
        title="Quem Sou" 
        subtitle="Web Designer, Estratega Digital e o parceiro que faltava ao seu negócio." 
      />
      
      {/* Introduction */}
      <section className="py-20 md:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            
            {/* Image Side */}
            <div className="md:w-1/2 relative">
              <ScrollReveal animation="slide-right">
                <div className="relative">
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange/10 rounded-full z-0 animate-pulse-subtle"></div>
                  <div className="absolute -top-6 -left-6 w-full h-full border-2 border-navy/10 dark:border-white/10 rounded-2xl z-0"></div>
                  
                  <div className="relative rounded-2xl shadow-2xl overflow-hidden h-[500px] z-10 group">
                    <img 
                      src={imgError ? fallbackImage : "/alexandre.jpg"}
                      onError={() => setImgError(true)} 
                      alt="Alexandre Godinho" 
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out-expo"
                    />
                    {/* Name Tag overlay */}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-navy/90 to-transparent p-8 pt-24 text-white">
                      <p className="font-heading font-bold text-xl">Alexandre Godinho</p>
                      <p className="text-orange text-sm font-medium uppercase tracking-wider">Fundador & Lead Creative</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Text Side */}
            <div className="md:w-1/2">
              <ScrollReveal animation="slide-left" delay={200}>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6 leading-tight">
                  Mais do que pixels, construo <span className="text-orange">negócios digitais.</span>
                </h2>
                
                <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed font-light">
                  <p>
                    A minha jornada no digital começou com uma frustração: ver excelentes negócios falharem online porque os seus sites eram confusos, lentos ou impossíveis de gerir.
                  </p>
                  <p>
                    Decidi fazer diferente. Em vez de ser apenas "o tipo da informática" ou uma agência impessoal onde você é apenas um número, posicionei-me como um <strong>parceiro estratégico</strong>.
                  </p>
                  <p className="font-medium text-navy dark:text-white">
                    Acredito que a tecnologia deve servir as pessoas, e não o contrário.
                  </p>
                  <p>
                    Quando trabalha comigo, não recebe apenas código. Recebe clareza, estrutura e uma visão orientada para resultados. O meu objetivo é simples: dar-lhe autonomia e ferramentas para crescer.
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row gap-4">
                  <Button href="/orcamento" variant="primary">Vamos conversar</Button>
                  <Button href="/portfolio" variant="outline-navy">Ver o meu trabalho</Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Visual Authority */}
      <section className="bg-navy dark:bg-slate-800 py-16 text-white relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-origami-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <ScrollReveal animation="fade-up" delay={0}>
              <div className="p-4 group">
                <span className="block text-4xl md:text-5xl font-heading font-bold text-orange mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp end={5} suffix="+" />
                </span>
                <span className="text-sm md:text-base text-gray-300 uppercase tracking-widest">Anos de Experiência</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="p-4 group">
                <span className="block text-4xl md:text-5xl font-heading font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp end={50} suffix="+" />
                </span>
                <span className="text-sm md:text-base text-gray-300 uppercase tracking-widest">Projetos Lançados</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={200}>
              <div className="p-4 group">
                <span className="block text-4xl md:text-5xl font-heading font-bold text-orange mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp end={100} suffix="%" />
                </span>
                <span className="text-sm md:text-base text-gray-300 uppercase tracking-widest">Entregas no Prazo</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={300}>
              <div className="p-4 group">
                <span className="block text-4xl md:text-5xl font-heading font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp end={24} suffix="h" />
                </span>
                <span className="text-sm md:text-base text-gray-300 uppercase tracking-widest">Tempo de Resposta</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-24 bg-lightgray dark:bg-slate-950 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-lightblue font-bold tracking-wider uppercase text-sm mb-2 block">Metodologia</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white">Os 3 Pilares do Meu Trabalho</h2>
              <div className="w-16 h-1 bg-orange mx-auto mt-6"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-orange/10 text-orange rounded-2xl flex items-center justify-center mb-6 rotate-3">
                  <Lightbulb size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4">1. Clareza Radical</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Elimino o "tecniquês". Falo a sua língua e torno simples o que parece complicado. A transparência sobre custos e prazos é total desde o primeiro email.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-navy/10 dark:bg-slate-700 text-navy dark:text-white rounded-2xl flex items-center justify-center mb-6 -rotate-3">
                  <Layers size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4">2. Estrutura Sólida</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Design bonito não chega. Cada botão, imagem ou texto existe por uma razão estratégica: converter visitantes em clientes. Construo para durar.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-lightblue/10 text-lightblue rounded-2xl flex items-center justify-center mb-6 rotate-3">
                  <Heart size={32} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-4">3. Proximidade</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Sem gestores de conta ou estagiários. O seu projeto é tratado por mim, do início ao fim. O sucesso do seu negócio é o meu cartão de visita.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Toolkit / Skills */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <ScrollReveal animation="slide-right">
                <h2 className="font-heading font-bold text-3xl text-navy dark:text-white mb-6">O meu Toolkit</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Utilizo as tecnologias mais modernas e robustas do mercado para garantir que o seu projeto é rápido, seguro e estável.
                </p>
                <div className="bg-navy/5 dark:bg-slate-800 p-6 rounded-xl border border-navy/10 dark:border-slate-700">
                  <h4 className="font-bold text-navy dark:text-white mb-2 flex items-center"><CheckCircle size={18} className="text-orange mr-2"/> Porque é que isto importa?</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Usar as ferramentas certas significa que o seu site carrega rápido, aparece no Google e não "parte" quando mais precisa dele.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:w-2/3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ScrollReveal animation="fade-up" delay={100}>
                  <div className="group">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg mr-3 group-hover:bg-orange/10 group-hover:text-orange transition-colors dark:text-white">
                        <PenTool size={24} />
                      </div>
                      <h3 className="font-bold text-xl text-navy dark:text-white">Interface & Experiência</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Tailwind CSS', 'Mobile-First', 'Acessibilidade Web', 'Design Systems', 'Dark Mode'].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-sm text-gray-600 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-up" delay={200}>
                  <div className="group">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg mr-3 group-hover:bg-orange/10 group-hover:text-orange transition-colors dark:text-white">
                        <Code size={24} />
                      </div>
                      <h3 className="font-bold text-xl text-navy dark:text-white">Desenvolvimento</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'TypeScript', 'Shopify', 'Vite', 'Git / GitHub', 'Supabase'].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-sm text-gray-600 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-up" delay={300}>
                  <div className="group">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg mr-3 group-hover:bg-orange/10 group-hover:text-orange transition-colors dark:text-white">
                        <BarChart size={24} />
                      </div>
                      <h3 className="font-bold text-xl text-navy dark:text-white">Performance & Dados</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Google Analytics 4', 'SEO Técnico', 'Google Search Console', 'PageSpeed Insights', 'Otimização de Conversão'].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-sm text-gray-600 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal / Offline Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 border-t border-gray-200 dark:border-slate-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl text-navy dark:text-white">Offline & Pessoal</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Porque ninguém é feito apenas de código.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* COFFEE ENTHUSIAST - INTERACTIVE */}
            <ScrollReveal animation="fade-up" delay={100}>
              <div 
                role="button"
                tabIndex={0}
                onClick={() => setCoffeeMode(!coffeeMode)}
                onKeyDown={(e) => handleKeyDown(e, () => setCoffeeMode(!coffeeMode))}
                className={`cursor-pointer p-6 rounded-xl shadow-sm text-center transition-all duration-500 h-full relative overflow-hidden group select-none outline-none focus:ring-4 focus:ring-orange/30
                  ${coffeeMode 
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.2)]' 
                    : 'bg-white dark:bg-slate-800 hover:shadow-lg hover:-translate-y-1'
                  }`}
              >
                 {coffeeMode && (
                   <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-100/20 dark:to-amber-900/20 pointer-events-none"></div>
                 )}

                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 relative z-10
                  ${coffeeMode ? 'bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-400 scale-110' : 'bg-orange/10 text-orange'}`}>
                  <Coffee size={24} className={coffeeMode ? "animate-pulse" : ""} />
                </div>
                
                {coffeeMode ? (
                   <div className="relative z-10 animate-fade-in text-left px-2">
                     <h3 className="font-bold text-amber-700 dark:text-amber-400 mb-4 tracking-wider text-center text-lg uppercase">Brewing Process</h3>
                     
                     <div className="space-y-3 text-xs">
                        <div>
                          <div className="flex justify-between text-amber-600 dark:text-amber-300 mb-1 font-bold">
                            <span className="flex items-center"><Thermometer size={10} className="mr-1"/> TEMP</span>
                            <span>93°C</span>
                          </div>
                          <div className="h-1.5 w-full bg-amber-200 dark:bg-amber-900 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 w-[80%] animate-[pulse_3s_infinite]"></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-amber-600 dark:text-amber-300 mb-1 font-bold">
                            <span className="flex items-center"><Droplets size={10} className="mr-1"/> EXTRACTION</span>
                            <span>PERFECT</span>
                          </div>
                          <div className="h-1.5 w-full bg-amber-200 dark:bg-amber-900 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-600 w-full animate-[pulse_4s_infinite]"></div>
                          </div>
                        </div>

                        <p className="text-center text-amber-800 dark:text-amber-200 italic mt-3 text-xs border-t border-amber-200 dark:border-amber-800/50 pt-2">
                          "Life happens between coffee."
                        </p>
                     </div>
                   </div>
                ) : (
                  <div className="relative z-10">
                    <h3 className="font-bold text-navy dark:text-white mb-2">Entusiasta de Café</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      Não funciono sem ele. A procura pelo café de especialidade perfeito é um hobby sério.
                    </p>
                     <span className="text-[10px] font-bold uppercase tracking-widest text-orange bg-orange/5 px-2 py-1 rounded border border-orange/20 group-hover:bg-orange/10 transition-colors">
                      Start Brewing
                    </span>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* GAMING MODE - INTERACTIVE (Existing) */}
            <ScrollReveal animation="fade-up" delay={200}>
              <div 
                role="button"
                tabIndex={0}
                onClick={() => setGameMode(!gameMode)}
                onKeyDown={(e) => handleKeyDown(e, () => setGameMode(!gameMode))}
                className={`cursor-pointer p-6 rounded-xl shadow-sm text-center transition-all duration-500 h-full relative overflow-hidden group select-none outline-none focus:ring-4 focus:ring-green-500/30
                  ${gameMode 
                    ? 'bg-slate-950 border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] scale-105 rotate-1' 
                    : 'bg-white dark:bg-slate-800 hover:shadow-lg hover:-translate-y-1'
                  }`}
              >
                {/* Game Mode Overlay - Scanlines */}
                {gameMode && (
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_4px,3px_100%]"></div>
                )}

                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 relative z-10
                   ${gameMode ? 'bg-green-500/20 text-green-500 animate-pulse' : 'bg-lightblue/10 text-lightblue'}`}>
                  {gameMode ? <Cpu size={24} /> : <Gamepad2 size={24} />}
                </div>

                {gameMode ? (
                  <div className="relative z-10 animate-fade-in font-mono">
                    <h3 className="font-bold text-green-400 mb-4 tracking-widest text-lg">PLAYER 1 READY</h3>
                    
                    <div className="space-y-3 text-xs text-left px-2">
                       <div>
                         <div className="flex justify-between text-green-300 mb-1">
                           <span className="flex items-center"><Target size={10} className="mr-1"/> FOCUS</span>
                           <span>100%</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-green-500 w-full animate-[pulse_2s_infinite]"></div>
                         </div>
                       </div>
                       
                       <div>
                         <div className="flex justify-between text-blue-300 mb-1">
                           <span className="flex items-center"><Zap size={10} className="mr-1"/> APM</span>
                           <span>300+</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-blue-500 w-[85%]"></div>
                         </div>
                       </div>

                       <div>
                         <div className="flex justify-between text-purple-300 mb-1">
                           <span className="flex items-center"><Crosshair size={10} className="mr-1"/> RANK</span>
                           <span>MASTER</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-purple-500 w-[92%]"></div>
                         </div>
                       </div>
                    </div>
                    
                    <p className="mt-4 text-[10px] text-gray-500 animate-pulse">CLICK TO EXIT</p>
                  </div>
                ) : (
                  <div className="relative z-10">
                    <h3 className="font-bold text-navy dark:text-white mb-2">Gaming Competitivo</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      Jogos online de ritmo acelerado. Ajudam a treinar os reflexos, a comunicação em equipa e a tomada de decisão sob pressão.
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-lightblue bg-lightblue/5 px-2 py-1 rounded border border-lightblue/20 group-hover:bg-lightblue/10 transition-colors">
                      Press Start
                    </span>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* ALWAYS LEARNING - INTERACTIVE */}
            <ScrollReveal animation="fade-up" delay={300}>
              <div 
                role="button"
                tabIndex={0}
                onClick={() => setLearnMode(!learnMode)}
                onKeyDown={(e) => handleKeyDown(e, () => setLearnMode(!learnMode))}
                className={`cursor-pointer p-6 rounded-xl shadow-sm text-center transition-all duration-500 h-full relative overflow-hidden group select-none outline-none focus:ring-4 focus:ring-indigo-500/30
                  ${learnMode 
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-2 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.2)]' 
                    : 'bg-white dark:bg-slate-800 hover:shadow-lg hover:-translate-y-1'
                  }`}
              >
                {learnMode && (
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-indigo-100/30 dark:to-indigo-900/30 pointer-events-none"></div>
                 )}

                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 relative z-10
                   ${learnMode ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 scale-110' : 'bg-navy/10 dark:bg-slate-700 text-navy dark:text-white'}`}>
                  {learnMode ? <Brain size={24} className="animate-pulse"/> : <BookOpen size={24} />}
                </div>

                {learnMode ? (
                  <div className="relative z-10 animate-fade-in text-left px-2 font-mono">
                     <h3 className="font-bold text-indigo-600 dark:text-indigo-300 mb-4 tracking-wider text-center text-lg uppercase">DATA UPLOAD...</h3>
                     
                     <div className="space-y-3 text-xs">
                        <div>
                          <div className="flex justify-between text-indigo-700 dark:text-indigo-300 mb-1 font-bold">
                            <span className="flex items-center"><Database size={10} className="mr-1"/> KNOWLEDGE BASE</span>
                            <span>EXPANDING</span>
                          </div>
                          <div className="h-1.5 w-full bg-indigo-200 dark:bg-indigo-900 rounded-full overflow-hidden">
                             {/* Striped animated bar */}
                            <div className="h-full bg-indigo-500 w-full animate-[pulse_2s_infinite] bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]"></div>
                          </div>
                        </div>

                        <div>
                           <div className="flex justify-between text-indigo-700 dark:text-indigo-300 mb-1 font-bold">
                            <span className="flex items-center"><Wifi size={10} className="mr-1"/> TRENDS SIGNAL</span>
                            <span>STRONG</span>
                          </div>
                          <div className="flex gap-1 justify-between">
                             {[1,2,3,4,5].map(i => (
                               <div key={i} className={`h-1.5 flex-1 rounded-sm bg-indigo-400 dark:bg-indigo-600 animate-pulse`} style={{animationDelay: `${i*100}ms`}}></div>
                             ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-center mt-3 text-indigo-500 dark:text-indigo-400 text-[10px] animate-bounce">
                           <Download size={12} className="mr-1" /> DOWNLOADING NEW SKILLS
                        </div>
                     </div>
                  </div>
                ) : (
                  <div className="relative z-10">
                    <h3 className="font-bold text-navy dark:text-white mb-2">Sempre a Aprender</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      O mundo digital muda depressa. Mantenho-me na crista da onda, explorando novas tecnologias e tendências todos os dias.
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-navy bg-navy/5 dark:bg-slate-700 dark:text-gray-300 px-2 py-1 rounded border border-navy/10 dark:border-slate-600 group-hover:bg-navy/10 transition-colors">
                      Access Database
                    </span>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-white dark:bg-slate-900 py-16 text-center transition-colors duration-300">
         <div className="max-w-4xl mx-auto px-4">
           <h2 className="font-heading font-bold text-2xl md:text-3xl text-navy dark:text-white mb-6">
             Pronto para colaborar?
           </h2>
           <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
             Se procura alguém que vista a camisola do seu projeto e traga resultados reais, estou aqui.
           </p>
           <Button href="/orcamento" variant="primary" className="shadow-lg hover:shadow-xl">
             Agendar uma reunião gratuita
           </Button>
         </div>
      </section>

    </div>
  );
};

export default AboutPage;