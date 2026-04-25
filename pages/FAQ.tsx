import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Button from '../components/Button';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div 
      className={`border rounded-xl overflow-hidden mb-4 transition-all duration-300 ease-in-out ${
        isOpen 
          ? 'bg-white dark:bg-slate-800 border-orange shadow-lg shadow-orange/5 ring-1 ring-orange/20' 
          : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-orange/30 dark:hover:border-slate-600 hover:shadow-sm'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none group"
        aria-expanded={isOpen}
      >
        <span className={`font-bold text-lg md:text-xl transition-colors duration-300 pr-6 ${
          isOpen ? 'text-orange' : 'text-navy dark:text-white group-hover:text-navy/80 dark:group-hover:text-white/80'
        }`}>
          {question}
        </span>
        <span className={`flex-shrink-0 transition-transform duration-300 ease-in-out ${
          isOpen ? 'rotate-180 text-orange' : 'text-gray-400 dark:text-gray-500 group-hover:text-orange'
        }`}>
          <ChevronDown size={24} strokeWidth={2.5} />
        </span>
      </button>
      
      {/* Smooth Grid Rows Animation */}
      <div 
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 md:px-6 pb-6">
            {/* Divider line that appears when open */}
            <div className="w-full h-px bg-gray-100 dark:bg-slate-700 mb-4 opacity-50"></div>
            
            <div 
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-base"
              dangerouslySetInnerHTML={{ __html: answer }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      category: "Websites & Processo Criativo",
      items: [
        {
          question: "Quanto tempo demora a construir um website?",
          answer: "O tempo varia consoante a complexidade. Um <strong>website institucional</strong> simples demora normalmente 2 a 3 semanas. Uma <strong>loja online</strong> completa pode levar 4 a 6 semanas. Estabelecemos um cronograma claro na proposta inicial e enviamos atualizações semanais."
        },
        {
          question: "Terei de escrever os textos do site?",
          answer: "Pode fornecer os seus próprios textos, mas também ofereço serviços de <strong>Copywriting</strong> para garantir que a mensagem é persuasiva e otimizada para o Google (SEO)."
        }
      ]
    },
    {
      category: "Custos & Pagamentos",
      items: [
        {
          question: "Qual é a forma de pagamento?",
          answer: "Geralmente trabalho com um sistema de <strong>50% de sinal</strong> na adjudicação para reservar o tempo de desenvolvimento, e os restantes <strong>50% na entrega final</strong>, antes do site ficar online. Para projetos acima de 1500€, podemos parcelar em 3 ou 4 vezes."
        },
        {
          question: "Existem custos mensais obrigatórios?",
          answer: "Para manter um site online, existem sempre custos externos de <strong>Alojamento</strong> e <strong>Domínio</strong>. O cliente é informado de todos os custos com total transparência antes do início do projeto."
        }
      ]
    },
    {
      category: "Manutenção & Garantia",
      items: [
        {
          question: "E se eu precisar de mudar algo depois do site estar pronto?",
          answer: "Apenas lojas online ou sites mais complexos têm um painel de gestão completo. Para sites institucionais, pequenas alterações (como uma simples imagem ou texto) <strong>não são cobradas</strong>, a não ser que seja algo complexo. Para necessidades recorrentes, pode adquirir um pacote de horas ou o nosso <strong>Plano de Manutenção Mensal</strong>, que já inclui 2 horas de manutenção."
        },
        {
          question: "O site tem garantia?",
          answer: "Sim. Ofereço uma garantia de <strong>30 dias</strong> após a entrega para correção de quaisquer bugs ou erros técnicos que possam ter passado despercebidos, sem qualquer custo adicional."
        },
        {
          question: "A quem pertence o site no final?",
          answer: "Após o pagamento integral, o site é **100% seu**. Não existem taxas de aluguer ou fidelização obrigatória. Pode, inclusive, mover o site para outro alojamento se desejar no futuro."
        }
      ]
    },
    {
      category: "Garantias & Propriedade Intelectual",
      items: [
         {
           question: "A quem pertence o código-fonte do website?",
           answer: "Após o pagamento integral do projeto, todos os direitos de propriedade sobre o design visual e conteúdos do website são transferidos para o cliente. A AG Webcraft retém os direitos de autor sobre bibliotecas de código proprietárias ou estruturas reutilizáveis, concedendo ao cliente uma licença vitalícia para a sua utilização."
         }
      ]
    },
    {
      category: "Alojamento & Técnico",
      items: [
        {
          question: "Onde ficam alojados os websites?",
          answer: "Utilizamos <strong>servidores e alojamentos nacionais</strong> para garantir velocidade e conformidade local. Para objetivos de internacionalização ou projetos específicos, utilizamos servidores internacionais altamente protegidos."
        }
      ]
    }
  ];

  return (
    <div className="bg-lightgray dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <PageHeader 
        title="Perguntas Frequentes" 
        subtitle="Respostas claras para as suas dúvidas sobre serviços e processos." 
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {faqs.map((section, sectionIndex) => (
          <ScrollReveal key={sectionIndex} animation="fade-up" delay={sectionIndex * 100}>
            <div className="mb-12">
              <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-6 border-l-4 border-orange pl-4 flex items-center">
                {section.category}
              </h3>
              <div>
                {section.items.map((item, itemIndex) => {
                  const globalIndex = sectionIndex * 100 + itemIndex;
                  return (
                    <FAQItem 
                      key={globalIndex}
                      question={item.question}
                      answer={item.answer}
                      isOpen={openIndex === globalIndex}
                      onClick={() => toggleFAQ(globalIndex)}
                    />
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        ))}

        <ScrollReveal animation="fade-up" delay={400}>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-gray-200 dark:border-slate-700 mt-12 shadow-sm transition-colors duration-300">
            <div className="w-16 h-16 bg-navy/5 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-navy dark:text-white">
              <MessageCircle size={32} />
            </div>
            <h3 className="font-heading font-bold text-xl text-navy dark:text-white mb-2">Ainda tem dúvidas?</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Não encontrou a resposta que procurava? O nosso chat está online ou envie um email.</p>
            <Button href="/contacto" variant="primary">Falar com o Alexandre</Button>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
};

export default FAQ;