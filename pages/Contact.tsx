import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle, HelpCircle, Loader2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';
import { RECAPTCHA_SITE_KEY } from '../constants';

// Add global definition for grecaptcha
declare global {
  interface Window {
    grecaptcha: any;
  }
}

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'O nome é obrigatório.';
    if (!formData.email.trim()) {
      newErrors.email = 'O email é obrigatório.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Por favor insira um email válido.';
    }
    if (!formData.subject) newErrors.subject = 'Por favor selecione um assunto.';
    if (!formData.message.trim()) newErrors.message = 'A mensagem não pode estar vazia.';
    if (!consent) newErrors.consent = 'É necessário aceitar a política de privacidade para continuar.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    
    if (validateForm()) {
      setIsSubmitting(true);

      try {
        // 1. Get reCAPTCHA token
        if (!window.grecaptcha) {
            throw new Error("Erro: reCAPTCHA não carregou. Verifique a sua conexão.");
        }

        window.grecaptcha.ready(async () => {
            try {
                const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'submit_contact' });
                
                // 2. Send Data + Token to Backend
                const response = await fetch('/send_mail.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...formData,
                        recaptcha_token: token
                    })
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    setIsSuccess(true);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                    setConsent(false);
                    setErrors({});
                    window.scrollTo({ top: 200, behavior: 'smooth' });
                } else {
                    setServerError(result.message || 'Ocorreu um erro ao enviar. Tente novamente.');
                }

            } catch (err) {
                console.error(err);
                setServerError('Erro técnico. Por favor envie email diretamente para web@agwebcraft.com');
            } finally {
                setIsSubmitting(false);
            }
        });

      } catch (error: any) {
         setServerError(error.message);
         setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    // Clear error when user types
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
      <PageHeader 
        title="Contacto" 
        subtitle="Vamos conversar sobre o seu projeto? Estou à distância de uma mensagem." 
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <ScrollReveal animation="slide-right">
                <h2 className="font-heading font-bold text-2xl text-navy dark:text-white mb-8">Informações</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-lightgray dark:bg-slate-800 rounded-lg flex items-center justify-center text-orange flex-shrink-0 group-hover:bg-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                      <Mail size={24} />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-navy dark:text-white group-hover:text-orange transition-colors">Email</h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">web@agwebcraft.com</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Respondo em até 24 horas.</p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-lightgray dark:bg-slate-800 rounded-lg flex items-center justify-center text-orange flex-shrink-0 group-hover:bg-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                      <Phone size={24} />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-navy dark:text-white group-hover:text-orange transition-colors">Telefone</h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">+351 912 345 678</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Seg-Sáb: 13h-17h / Dom: 14h-17h</p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="w-12 h-12 bg-lightgray dark:bg-slate-800 rounded-lg flex items-center justify-center text-orange flex-shrink-0 group-hover:bg-orange group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md">
                      <MapPin size={24} />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-navy dark:text-white group-hover:text-orange transition-colors">Localização</h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">Chamusca, Santarém, Portugal</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Atendo clientes globalmente.</p>
                    </div>
                  </div>
                </div>

                 <div className="mt-12 p-6 bg-navy dark:bg-slate-800 text-white rounded-xl shadow-lg border border-navy/20 dark:border-slate-700 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                  <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2 flex items-center"><HelpCircle size={20} className="mr-2"/> Perguntas Frequentes</h3>
                    <p className="text-sm text-gray-300 mb-6">
                      Tem dúvidas sobre preços, prazos ou como funciona o processo? A resposta pode estar aqui.
                    </p>
                    <Button href="/faq" variant="outline-white" className="w-full text-sm py-2">
                      Ver Perguntas Frequentes
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <ScrollReveal animation="slide-left" delay={200}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-slate-700 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 dark:bg-orange/10 rounded-full -mr-16 -mt-16 pointer-events-none transition-transform duration-700 group-hover:scale-150"></div>
                  
                  <h2 className="font-heading font-bold text-2xl text-navy dark:text-white mb-6 relative z-10">Envie-me uma mensagem</h2>
                  
                  {isSuccess ? (
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-10 text-center animate-fade-in-up relative z-10">
                      <div className="w-20 h-20 bg-green-100 dark:bg-green-800 text-green-500 dark:text-green-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <CheckCircle size={40} />
                      </div>
                      <h3 className="font-bold text-2xl text-navy dark:text-white mb-4">Mensagem Enviada!</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
                        Obrigado pelo contacto. Recebi a sua mensagem e irei responder para o seu email nas próximas 24 horas.
                      </p>
                      <button 
                        onClick={() => setIsSuccess(false)}
                        className="bg-navy dark:bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-navy/90 transition-all shadow-lg hover:-translate-y-1"
                      >
                        Enviar nova mensagem
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10" noValidate>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Completo <span className="text-orange">*</span></label>
                          <input 
                            type="text" 
                            id="name" 
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all hover:border-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-900 dark:border-slate-600 dark:text-white dark:focus:bg-slate-800 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                            placeholder="O seu nome"
                            disabled={isSubmitting}
                          />
                          {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email <span className="text-orange">*</span></label>
                          <input 
                            type="email" 
                            id="email" 
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all hover:border-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-900 dark:border-slate-600 dark:text-white dark:focus:bg-slate-800 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                            placeholder="exemplo@email.com"
                            disabled={isSubmitting}
                          />
                          {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assunto <span className="text-orange">*</span></label>
                        <select 
                          id="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white hover:border-gray-400 dark:bg-slate-900 dark:border-slate-600 dark:text-white dark:focus:bg-slate-800 ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                          disabled={isSubmitting}
                        >
                          <option value="">Selecione um assunto...</option>
                          <option value="website">Quero um Website Institucional</option>
                          <option value="ecommerce">Quero uma Loja Online</option>
                          <option value="landing">Quero uma Landing Page</option>
                          <option value="other">Outro assunto</option>
                        </select>
                        {errors.subject && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.subject}</p>}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mensagem <span className="text-orange">*</span></label>
                        <textarea 
                          id="message" 
                          rows={4} 
                          value={formData.message}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all resize-none hover:border-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-900 dark:border-slate-600 dark:text-white dark:focus:bg-slate-800 ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                          placeholder="Conte-me um pouco sobre o seu projeto..."
                          disabled={isSubmitting}
                        ></textarea>
                        {errors.message && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.message}</p>}
                      </div>

                      {/* Consent Checkbox */}
                      <div className="pt-2">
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
                              className="focus:ring-orange h-4 w-4 text-orange border-gray-300 rounded cursor-pointer"
                              disabled={isSubmitting}
                            />
                          </div>
                          <div className="ml-3 text-sm">
                            <label htmlFor="consent" className="font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                              Li e aceito os <Link to="/termos" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline">Termos e Condições</Link> e a <Link to="/privacidade" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline">Política de Privacidade</Link>.
                            </label>
                            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">Autorizo o tratamento dos meus dados para efeitos de resposta a este contacto.</p>
                          </div>
                        </div>
                        {errors.consent && <p className="text-red-500 text-xs mt-1 flex items-center"><AlertCircle size={12} className="mr-1"/>{errors.consent}</p>}
                      </div>

                      {serverError && (
                          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-300 text-sm flex items-center">
                              <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                              {serverError}
                          </div>
                      )}

                      <Button 
                        className="w-full md:w-auto group disabled:opacity-70 disabled:cursor-not-allowed min-w-[180px]" 
                        onClick={() => {}} 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <Loader2 size={18} className="mr-2 animate-spin" /> A enviar...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center">
                            Enviar Mensagem <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;