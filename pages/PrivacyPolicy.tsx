import React, { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title="Política de Privacidade" 
        subtitle="O nosso compromisso com a segurança e transparência dos seus dados." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal animation="fade-up">
          <div className="prose prose-lg prose-navy max-w-none text-gray-600">
            <p className="text-sm text-gray-500"><strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-PT')}</p>

            <h3>1. Compromisso de Privacidade</h3>
            <p>
              A <strong>AG Webcraft</strong> ("nós", "nosso") respeita a privacidade individual e valoriza a confiança dos seus clientes, parceiros e visitantes. Esta Política de Privacidade descreve as nossas práticas de recolha, utilização, conservação e proteção de dados pessoais, em estrito cumprimento com o Regulamento Geral de Proteção de Dados (RGPD - Regulamento UE 2016/679) e a legislação portuguesa aplicável.
            </p>

            <h3>2. Responsável pelo Tratamento</h3>
            <p>
              O responsável pelo tratamento dos dados pessoais recolhidos através deste website é:<br/>
              <strong>Nome:</strong> Alexandre Godinho (AG Webcraft)<br/>
              <strong>Email do Encarregado de Proteção de Dados (DPO):</strong> web@agwebcraft.com<br/>
              <strong>Localização:</strong> Chamusca, Santarém, Portugal
            </p>

            <h3>3. Dados Recolhidos e Finalidade</h3>
            <p>Recolhemos e tratamos os seguintes dados pessoais para as finalidades indicadas:</p>
            <ul>
              <li>
                <strong>Gestão de Contactos e Orçamentos:</strong> Nome, endereço de email, contacto telefónico e detalhes do projeto, fornecidos voluntariamente através dos formulários de contacto.
                <br/><em>Base Legal:</em> Diligência pré-contratual a pedido do titular dos dados.
              </li>
              <li>
                <strong>Prestação de Serviços:</strong> Dados necessários para a celebração e execução de contratos de prestação de serviços (desenvolvimento web, manutenção, consultoria).
                <br/><em>Base Legal:</em> Execução de contrato.
              </li>
              <li>
                <strong>Faturação e Cumprimento Legal:</strong> NIF, morada e dados de pagamento para emissão de faturas.
                <br/><em>Base Legal:</em> Cumprimento de obrigação legal.
              </li>
              <li>
                <strong>Dados de Navegação (Cookies):</strong> Endereço IP, tipo de dispositivo, navegador e comportamento no site para análise estatística e segurança.
                <br/><em>Base Legal:</em> Interesse legítimo e consentimento (para cookies não essenciais).
              </li>
            </ul>

            <h3>4. Conservação dos Dados</h3>
            <p>
              Os dados pessoais serão conservados apenas durante o período necessário para as finalidades que motivaram a sua recolha:
            </p>
            <ul>
              <li><strong>Dados fiscais e contabilísticos:</strong> 10 anos (prazo legal obrigatório).</li>
              <li><strong>Dados contratuais:</strong> Durante a vigência do contrato e até 2 anos após o seu termo, salvo contencioso pendente.</li>
              <li><strong>Pedidos de informação não convertidos em cliente:</strong> 12 meses após o último contacto.</li>
            </ul>

            <h3>5. Partilha de Dados com Terceiros</h3>
            <p>
              A AG Webcraft não vende, aluga ou comercializa os seus dados pessoais. A partilha de dados ocorre apenas com subcontratantes estritamente necessários para a prestação do serviço, que garantem conformidade com o RGPD:
            </p>
            <ul>
              <li>Fornecedores de Alojamento Web e Infraestrutura (Cloud).</li>
              <li>Plataformas de Email e Comunicação.</li>
              <li>Software de Faturação Certificado.</li>
              <li>Autoridade Tributária (para cumprimento de obrigações fiscais).</li>
            </ul>

            <h3>6. Segurança da Informação</h3>
            <p>
              Adotamos medidas técnicas e organizativas adequadas para proteger os seus dados contra a destruição, perda, alteração, divulgação ou acesso não autorizado. Estas incluem:
            </p>
            <ul>
              <li>Protocolo de segurança HTTPS/SSL em todas as comunicações do website.</li>
              <li>Backups regulares e encriptados.</li>
              <li>Controlo de acessos restrito à infraestrutura tecnológica.</li>
            </ul>

            <h3>7. Direitos dos Titulares dos Dados</h3>
            <p>De acordo com o RGPD, tem o direito de, a qualquer momento:</p>
            <ul>
              <li>Solicitar o <strong>acesso</strong> aos dados pessoais que lhe digam respeito.</li>
              <li>Solicitar a <strong>retificação</strong> de dados incorretos ou incompletos.</li>
              <li>Solicitar o <strong>apagamento</strong> dos seus dados ("direito a ser esquecido"), exceto quando a conservação for exigida por lei.</li>
              <li>Solicitar a <strong>limitação</strong> do tratamento.</li>
              <li>Solicitar a <strong>portabilidade</strong> dos dados para outra entidade.</li>
              <li><strong>Opor-se</strong> ao tratamento dos seus dados.</li>
            </ul>
            <p>
              Para exercer qualquer um destes direitos, deverá enviar um pedido por escrito para o email <strong>web@agwebcraft.com</strong>.
            </p>

            <h3>8. Cookies</h3>
            <p>
              Este website utiliza cookies para melhorar a experiência de navegação. Pode configurar o seu navegador para recusar cookies, embora isso possa limitar algumas funcionalidades do site. Para mais detalhes, consulte o nosso banner de cookies.
            </p>

            <h3>9. Atualizações e Reclamações</h3>
            <p>
              Reservamo-nos o direito de atualizar esta política a qualquer momento. Em caso de litígio ou se considerar que os seus dados não estão a ser tratados em conformidade com a lei, tem o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default PrivacyPolicy;