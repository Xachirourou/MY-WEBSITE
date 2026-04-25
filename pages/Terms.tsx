import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';

const Terms: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title="Termos e Condições" 
        subtitle="Regras claras para uma parceria de sucesso." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal animation="fade-up">
          <div className="prose prose-lg prose-navy max-w-none text-gray-600">
            <p className="text-sm text-gray-500"><strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-PT')}</p>

            <h3>1. Âmbito e Aceitação</h3>
            <p>
              Estes Termos e Condições de Serviço ("Termos") regulam a utilização do website da AG Webcraft e a prestação de serviços digitais (Web Design, Desenvolvimento, Consultoria e Manutenção) por Alexandre Godinho. A adjudicação de qualquer serviço implica a aceitação integral e sem reservas destes Termos.
            </p>

            <h3>2. Descrição dos Serviços</h3>
            <p>
              Os serviços serão prestados conforme as especificações detalhadas na Proposta Comercial ou Orçamento aprovado pelo Cliente. Qualquer alteração ao escopo do projeto (novas funcionalidades, páginas extra, redesign após aprovação) será considerada trabalho adicional e orçamentada separadamente.
            </p>

            <h3>3. Obrigações do Cliente</h3>
            <p>Para o bom cumprimento do projeto, o Cliente compromete-se a:</p>
            <ul>
              <li>Fornecer todo o conteúdo necessário (textos, imagens, logótipos) em tempo útil e em formato digital editável.</li>
              <li>Fornecer feedback e aprovações dentro dos prazos estipulados para evitar atrasos no cronograma.</li>
              <li>Garantir que possui os direitos de autor e licenças de todo o material fornecido para inclusão no website.</li>
            </ul>

            <h3>4. Condições de Pagamento</h3>
            <ul>
              <li><strong>Adjudicação:</strong> O início dos trabalhos está condicionado ao pagamento de um sinal de 50% do valor total orçamentado.</li>
              <li><strong>Entrega Final:</strong> O remanescente (50%) deverá ser liquidado antes da publicação final do website no domínio do Cliente ou da entrega das credenciais de acesso.</li>
              <li><strong>Atrasos:</strong> O não pagamento das faturas nas datas de vencimento poderá implicar a suspensão imediata dos serviços ou a retenção da entrega do projeto.</li>
            </ul>

            <h3>5. Propriedade Intelectual</h3>
            <ul>
              <li><strong>Direitos do Cliente:</strong> Após o pagamento integral, a propriedade do design visual final e dos conteúdos do website é transferida para o Cliente.</li>
              <li><strong>Direitos da AG Webcraft:</strong> Reservamo-nos os direitos de autor sobre o código-fonte base, metodologias e bibliotecas proprietárias utilizadas, concedendo ao Cliente uma licença perpétua e não exclusiva de utilização.</li>
              <li><strong>Créditos:</strong> Salvo acordo de confidencialidade (NDA), a AG Webcraft reserva-se o direito de incluir o projeto no seu portfólio e manter um link discreto de "Designed by AG Webcraft" no rodapé do site.</li>
            </ul>

            <h3>6. Garantia e Suporte</h3>
            <p>
              A AG Webcraft oferece uma <strong>garantia de 30 dias</strong> após a entrega do projeto para a correção de quaisquer erros técnicos (bugs) imputáveis ao desenvolvimento.
            </p>
            <p><strong>Exclusões da Garantia:</strong></p>
            <ul>
              <li>Problemas causados por alterações efetuadas pelo Cliente ou terceiros.</li>
              <li>Incompatibilidades futuras causadas por atualizações de browsers, plugins de terceiros ou plataformas CMS (ex: WordPress) se não houver contrato de manutenção ativo.</li>
              <li>Falhas no serviço de alojamento (se contratado externamente pelo Cliente).</li>
            </ul>

            <h3>7. Limitação de Responsabilidade</h3>
            <p>
              Em nenhuma circunstância a AG Webcraft será responsável por quaisquer danos indiretos, perda de lucros, perda de dados ou interrupção de negócio decorrentes da utilização ou incapacidade de utilização do website. A responsabilidade máxima da AG Webcraft está limitada ao montante efetivamente pago pelo Cliente pelo serviço em causa.
            </p>

            <h3>8. Cancelamento e Resolução</h3>
            <ul>
              <li><strong>Pelo Cliente:</strong> Em caso de desistência do Cliente após o início dos trabalhos, o valor do sinal inicial não será reembolsado, servindo para cobrir os custos administrativos e horas já alocadas.</li>
              <li><strong>Pela AG Webcraft:</strong> Reservamo-nos o direito de rescindir o contrato em caso de incumprimento grave por parte do Cliente (ex: falta de pagamento, comunicação ofensiva), sendo devido o pagamento pelo trabalho realizado até à data.</li>
            </ul>

            <h3>9. Lei Aplicável e Foro</h3>
            <p>
              Estes Termos regem-se pela lei portuguesa. Para a resolução de qualquer litígio emergente da interpretação ou execução destes Termos, será competente o Tribunal da Comarca de Santarém, com expressa renúncia a qualquer outro.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Terms;