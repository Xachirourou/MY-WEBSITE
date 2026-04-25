import React from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import { Monitor, ShoppingBag, LayoutTemplate, BarChart, Check, Zap, Shield, Search, Server, Rocket, AlertCircle, Users, Eye, X } from 'lucide-react';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
      <PageHeader 
        title="Serviços & Investimento" 
        subtitle="Soluções digitais transparentes. Sem custos escondidos, focadas no seu retorno." 
      />

      {/* Intro Stats */}
      <section className="bg-white dark:bg-slate-900 py-12 border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-orange/10 rounded-full flex items-center justify-center text-orange">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-navy dark:text-white">Rapidez</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Sites otimizados que carregam num piscar de olhos.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-lightblue/10 rounded-full flex items-center justify-center text-lightblue">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="font-bold text-navy dark:text-white">Segurança</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Certificados SSL e proteção contra ataques incluídos.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 bg-navy/10 dark:bg-slate-700 rounded-full flex items-center justify-center text-navy dark:text-white">
                <Search size={24} />
              </div>
              <div>
                <h3 className="font-bold text-navy dark:text-white">SEO Friendly</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Estrutura pronta para ser encontrada no Google.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Service 1: Institucional */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center mb-32">
              <div className="md:w-1/2 order-2 md:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy/5 dark:bg-slate-800 text-navy dark:text-white text-xs font-bold uppercase tracking-wider mb-6">
                  <Monitor size={14} />
                  <span>Presença Profissional</span>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">
                  Websites Institucionais
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  A sua morada digital. Ideal para empresas de serviços, advogados, clínicas e consultores que precisam de transmitir autoridade e confiança imediata.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Design Exclusivo (Sem templates prontos)
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Otimização Mobile (Responsivo)
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Integração com WhatsApp/Email
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Formação para Gestão de Conteúdos
                    </li>
                  </ul>
                </div>
                <Button href="/orcamento" variant="outline-navy">Configurar o meu Site</Button>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 relative group">
                <div className="absolute inset-0 bg-navy/5 dark:bg-slate-800 transform rotate-3 rounded-2xl transition-transform group-hover:rotate-6 duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=85&w=1600&auto=format&fit=crop" 
                  alt="Exemplo de Website Institucional" 
                  className="rounded-2xl shadow-xl w-full relative z-10 transform transition-transform group-hover:-translate-y-2 duration-500" 
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Service 2: E-Commerce */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center mb-32">
              <div className="md:w-1/2 relative group">
                 <div className="absolute inset-0 bg-orange/5 dark:bg-orange/10 transform -rotate-3 rounded-2xl transition-transform group-hover:-rotate-6 duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=85&w=1600&auto=format&fit=crop" 
                  alt="Loja Online E-Commerce" 
                  className="rounded-2xl shadow-xl w-full relative z-10 transform transition-transform group-hover:-translate-y-2 duration-500" 
                />
              </div>
              <div className="md:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange/10 text-orange text-xs font-bold uppercase tracking-wider mb-6">
                  <ShoppingBag size={14} />
                  <span>Vendas Online</span>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">
                  Lojas Online (E-Commerce)
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  Transforme visitantes em compradores. Crio lojas robustas (Shopify ou WooCommerce) focadas na experiência de compra e na facilidade de gestão para si.
                </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Gestão de Stocks e Encomendas
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Pagamentos (MBWAY, Visa, PayPal)
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Recuperação de Carrinhos
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Cálculo Automático de Portes
                    </li>
                  </ul>
                </div>
                <Button href="/orcamento" variant="outline-navy">Criar Loja Online</Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Service 3: Landing Pages */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center mb-32">
              <div className="md:w-1/2 order-2 md:order-1">
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lightblue/10 text-lightblue text-xs font-bold uppercase tracking-wider mb-6">
                  <LayoutTemplate size={14} />
                  <span>Alta Conversão</span>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">
                  Landing Pages & Campanhas
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  Páginas desenhadas com um único objetivo: vender. Essenciais para lançamentos de produtos, venda de cursos, e-books ou captação de leads.
                </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Design Focado em Conversão
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Velocidade Extrema
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Integração com Email Marketing
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Instalação de Pixels (FB/Google)
                    </li>
                  </ul>
                </div>
                <Button href="/orcamento" variant="outline-navy">Lançar Campanha</Button>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 relative group">
                <div className="absolute inset-0 bg-lightblue/10 transform rotate-3 rounded-2xl transition-transform group-hover:rotate-6 duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=85&w=1600&auto=format&fit=crop" 
                  alt="Landing Page Design" 
                  className="rounded-2xl shadow-xl w-full relative z-10 transform transition-transform group-hover:-translate-y-2 duration-500" 
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Service 4: SEO (Restored/Added) */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center mb-32">
              <div className="md:w-1/2 relative group">
                 <div className="absolute inset-0 bg-green-100 dark:bg-green-900/30 transform -rotate-3 rounded-2xl transition-transform group-hover:-rotate-6 duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=85&w=1600&auto=format&fit=crop" 
                  alt="SEO e Otimização Digital" 
                  className="rounded-2xl shadow-xl w-full relative z-10 transform transition-transform group-hover:-translate-y-2 duration-500" 
                />
              </div>
              <div className="md:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider mb-6">
                  <BarChart size={14} />
                  <span>Visibilidade Google</span>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">
                  SEO & Otimização
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  Não basta ter um site bonito, é preciso ser encontrado. Otimizo o seu conteúdo e a estrutura técnica para aparecer nas primeiras posições.
                </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Pesquisa de Palavras-chave
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Otimização On-Page
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Perfil Google Business
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Relatórios de Performance
                    </li>
                  </ul>
                </div>
                <Button href="/orcamento" variant="outline-navy">Melhorar Ranking</Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Service 5: Web Maintenance (New) */}
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center mb-32">
              <div className="md:w-1/2 order-2 md:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold uppercase tracking-wider mb-6">
                  <Server size={14} />
                  <span>Paz de Espírito</span>
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white mb-6">
                  Manutenção & Alojamento
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  Deixe a parte técnica comigo. Garanto que o seu site está sempre online, seguro e rápido, enquanto você se foca em gerir o seu negócio.
                </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Alojamento de Alta Performance
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Backups Diários Automáticos
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Contas de Email Profissionais
                    </li>
                    <li className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                      <Check size={16} className="text-orange mr-2 flex-shrink-0" /> Atualizações de Segurança
                    </li>
                  </ul>
                </div>
                <Button href="/orcamento" variant="outline-navy">Subscrever Manutenção</Button>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 relative group">
                <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 transform rotate-3 rounded-2xl transition-transform group-hover:rotate-6 duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=85&w=1600&auto=format&fit=crop" 
                  alt="Manutenção Web e Suporte" 
                  className="rounded-2xl shadow-xl w-full relative z-10 transform transition-transform group-hover:-translate-y-2 duration-500 grayscale group-hover:grayscale-0 transition-all" 
                />
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* --- NEW SECTION: COMPARISON TABLE (OBJECTION HANDLING) --- */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800/50 border-t border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <span className="text-orange font-bold tracking-wider uppercase text-sm mb-2 block">Porquê a AG Webcraft?</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white">
                Mais do que apenas código
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                Compare o que recebe connosco versus outras opções no mercado.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b-2 border-gray-200 dark:border-slate-700">
                    <th className="p-4 text-navy dark:text-white font-heading font-bold text-lg w-1/3">Funcionalidade</th>
                    <th className="p-4 text-gray-400 font-heading font-semibold text-lg w-1/3 text-center opacity-70">Freelancer "Barato"</th>
                    <th className="p-4 text-orange font-heading font-bold text-lg w-1/3 text-center bg-orange/5 dark:bg-orange/10 rounded-t-xl">AG Webcraft</th>
                  </tr>
                </thead>
                <tbody className="text-sm md:text-base">
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Foco em Conversão</td>
                    <td className="p-4 text-center text-gray-400"><X size={20} className="mx-auto" /></td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold"><Check size={20} className="mx-auto text-green-500" /></td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Identidade Visual</td>
                    <td className="p-4 text-center text-gray-500">Templates Genéricos</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">100% Personalizado</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Performance (Velocidade)</td>
                    <td className="p-4 text-center text-gray-500">Lento e Pesado</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">Otimizado (Core Vitals)</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Suporte Pós-Venda</td>
                    <td className="p-4 text-center text-gray-500">Desaparece</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">Parceria Contínua</td>
                  </tr>
                   <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Propriedade Intelectual</td>
                    <td className="p-4 text-center text-gray-500">Taxas Mensais Eternas</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">Site 100% Seu</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Segurança & Backups</td>
                    <td className="p-4 text-center text-gray-500">Vulnerável</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">Nível Empresarial</td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-gray-200">Autonomia (Formação)</td>
                    <td className="p-4 text-center text-gray-500">Dependência Técnica</td>
                    <td className="p-4 text-center text-navy dark:text-white bg-orange/5 dark:bg-orange/10 font-bold">Formação Incluída</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 bg-lightgray dark:bg-slate-950 relative overflow-hidden transition-colors duration-300" id="investimento">
         <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-10">
              <span className="text-orange font-bold tracking-wider uppercase text-sm mb-2 block">Investimento</span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy dark:text-white">
                Planos claros, sem surpresas
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                Soluções completas para lançar o seu negócio, e serviços contínuos para o manter no topo.
              </p>
            </div>

            {/* Disclaimer Alert */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-4 flex items-start">
                <AlertCircle className="text-blue-500 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-sm text-blue-800 dark:text-blue-200 text-left">
                  <strong>Nota Importante:</strong> Os valores apresentados abaixo são meramente indicativos ("Desde"). Cada projeto tem as suas especificidades e o orçamento final será ajustado às suas necessidades reais após a nossa primeira reunião.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* CATEGORY 1: WEB DEVELOPMENT (One-off) */}
          <div className="mb-8">
            <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-6 flex items-center">
              <Rocket size={20} className="mr-2 text-orange" /> Desenvolvimento & Criação
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-16">
            
            {/* Basic Website Package */}
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="mb-4">
                  <span className="bg-lightblue/10 text-lightblue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Starter</span>
                </div>
                <h3 className="text-navy dark:text-white font-bold text-2xl mb-2">Landing Page</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Perfeito para validar ideias, captar leads ou campanhas de publicidade.</p>
                
                <div className="mb-8 pb-8 border-b border-gray-100 dark:border-slate-700">
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase mb-1">Desde</div>
                  <span className="text-4xl font-heading font-bold text-navy dark:text-white">450€</span>
                  <span className="text-gray-400 text-xs block mt-1">Pagamento Único</span>
                </div>

                <div className="space-y-4 mb-8 flex-grow">
                  <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> <strong>Página Única</strong> (Long scrolling)</li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Design Responsivo (Mobile)</li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Formulário de Contacto</li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Integração Analytics</li>
                  </ul>
                </div>
                
                <Button href="/orcamento" variant="outline-navy" className="w-full text-sm">Começar Agora</Button>
              </div>
            </ScrollReveal>

            {/* Pro Website Package */}
            <ScrollReveal animation="fade-up" delay={0}>
              <div className="bg-navy dark:bg-slate-700 text-white rounded-2xl shadow-2xl p-8 relative overflow-hidden border border-navy/50 h-full flex flex-col transform md:scale-105 z-10">
                <div className="absolute top-0 right-0 bg-orange text-white text-xs font-bold px-3 py-1 rounded-bl-lg">MAIS POPULAR</div>
                
                <div className="mb-4">
                   <span className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Institucional</span>
                </div>
                <h3 className="font-bold text-2xl mb-2 text-white">Website Pro</h3>
                <p className="text-gray-300 text-sm mb-6">A presença digital completa para empresas que querem autoridade.</p>
                
                <div className="mb-8 pb-8 border-b border-white/10">
                  <div className="text-xs text-gray-400 font-bold uppercase mb-1">Desde</div>
                  <span className="text-4xl font-heading font-bold text-white">850€</span>
                  <span className="text-gray-400 text-xs block mt-1">Pagamento Único</span>
                </div>

                <div className="space-y-4 mb-8 flex-grow">
                  <ul className="space-y-3 text-sm text-gray-200">
                    <li className="flex items-start"><Check size={16} className="text-orange mr-3 mt-0.5 flex-shrink-0" /> <strong>Até 6 Páginas</strong> Personalizadas</li>
                    <li className="flex items-start"><Check size={16} className="text-orange mr-3 mt-0.5 flex-shrink-0" /> Blog / Área de Notícias</li>
                    <li className="flex items-start"><Check size={16} className="text-orange mr-3 mt-0.5 flex-shrink-0" /> Painel de Gestão Fácil (CMS)</li>
                    <li className="flex items-start"><Check size={16} className="text-orange mr-3 mt-0.5 flex-shrink-0" /> Otimização SEO Base</li>
                    <li className="flex items-start"><Check size={16} className="text-orange mr-3 mt-0.5 flex-shrink-0" /> Configuração Google Maps</li>
                  </ul>
                </div>

                <Button href="/orcamento" variant="primary" className="w-full shadow-orange/20 text-sm">Escolher este plano</Button>
              </div>
            </ScrollReveal>

            {/* E-Commerce Package */}
            <ScrollReveal animation="fade-up" delay={200}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="mb-4">
                  <span className="bg-orange/10 text-orange px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Vendas</span>
                </div>
                <h3 className="text-navy dark:text-white font-bold text-2xl mb-2">Loja Online</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Tudo o que precisa para vender produtos físicos ou digitais 24/7.</p>
                
                <div className="mb-8 pb-8 border-b border-gray-100 dark:border-slate-700">
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase mb-1">Desde</div>
                  <span className="text-4xl font-heading font-bold text-navy dark:text-white">1200€</span>
                  <span className="text-gray-400 text-xs block mt-1">Valor Estimado</span>
                </div>

                <div className="space-y-4 mb-8 flex-grow">
                  <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> <strong>Produtos Ilimitados</strong></li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Pagamentos (MBWAY, Visa)</li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Gestão de Stocks e Envios</li>
                    <li className="flex items-start"><Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" /> Emails Transacionais</li>
                  </ul>
                </div>

                <Button href="/orcamento" variant="outline-navy" className="w-full text-sm">Criar Loja</Button>
              </div>
            </ScrollReveal>

          </div>

          {/* CATEGORY 2: SERVICES & SUPPORT */}
          <div className="mb-8 border-t border-gray-200 dark:border-slate-800 pt-12">
            <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-6 flex items-center">
              <Server size={20} className="mr-2 text-orange" /> Aceleração & Suporte
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            
            {/* SEO Starter Pack */}
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-green-600 dark:text-green-400">
                    <BarChart size={24} />
                  </div>
                  <h4 className="font-bold text-lg text-navy dark:text-white leading-tight">SEO Starter Pack</h4>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  Ideal para <strong>sites já existentes</strong>. Auditoria técnica, pesquisa de palavras-chave e otimização inicial.
                </p>
                
                <div className="pt-4 border-t border-gray-50 dark:border-slate-700 mt-auto">
                  <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Desde</div>
                  <div className="text-2xl font-bold text-navy dark:text-white">200€</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">Pagamento Único</div>
                  <Button href="/orcamento" variant="outline-navy" className="w-full text-xs px-4 py-2">Contratar</Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Consultoria Estratégica (NEW) */}
            <ScrollReveal animation="fade-up" delay={150}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                    <Users size={24} />
                  </div>
                  <h4 className="font-bold text-lg text-navy dark:text-white leading-tight">Consultoria Estratégica</h4>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  Sessão de 1h para delinear a estratégia digital do seu negócio ou resolver dúvidas específicas.
                </p>
                
                <div className="pt-4 border-t border-gray-50 dark:border-slate-700 mt-auto">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Desde</div>
                  <div className="text-2xl font-bold text-navy dark:text-white">75€</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">Por Sessão</div>
                  <Button href="/orcamento" variant="outline-navy" className="w-full text-xs px-4 py-2">Agendar</Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Auditoria UX/UI (NEW) */}
            <ScrollReveal animation="fade-up" delay={200}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                    <Eye size={24} />
                  </div>
                  <h4 className="font-bold text-lg text-navy dark:text-white leading-tight">Auditoria UX/UI</h4>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  Análise de usabilidade do seu site atual com relatório de melhorias para aumentar conversões.
                </p>
                
                <div className="pt-4 border-t border-gray-50 dark:border-slate-700 mt-auto">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Desde</div>
                  <div className="text-2xl font-bold text-navy dark:text-white">150€</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">Pagamento Único</div>
                  <Button href="/orcamento" variant="outline-navy" className="w-full text-xs px-4 py-2">Pedir Análise</Button>
                </div>
              </div>
            </ScrollReveal>

            {/* Maintenance Package */}
            <ScrollReveal animation="fade-up" delay={250}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border-l-4 border-orange p-6 flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-200">
                    <Server size={24} />
                  </div>
                  <h4 className="font-bold text-lg text-navy dark:text-white leading-tight">Manutenção Mensal</h4>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  Alojamento, emails, backups e atualizações. O seu site sempre seguro e atualizado.
                </p>
                
                <div className="pt-4 border-t border-gray-50 dark:border-slate-700 mt-auto">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Desde</div>
                  <div className="text-2xl font-bold text-navy dark:text-white">35€</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">Mensal</div>
                  <Button href="/orcamento" variant="outline-navy" className="w-full text-xs px-4 py-2">Subscrever</Button>
                </div>
              </div>
            </ScrollReveal>

          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-800 inline-block px-4 py-2 rounded-full border border-gray-200 dark:border-slate-700">
              * Isento de IVA ao abrigo do artigo 53.º do CIVA. Os valores apresentados são base e podem variar consoante a complexidade específica do projeto.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ServicesPage;