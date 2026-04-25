import { Monitor, ShoppingBag, LayoutTemplate, BarChart, Server } from 'lucide-react';
import { NavItem, Service, Project, Testimonial, BlogPost } from './types';

// RECAPTCHA CONFIGURATION
// Obtenha estas chaves em: https://www.google.com/recaptcha/admin/create (Escolha v3)
export const RECAPTCHA_SITE_KEY = 'SUA_SITE_KEY_AQUI'; 

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Portfólio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contacto', href: '/contacto' },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Websites Institucionais',
    description: 'A sua morada digital profissional. Desenvolvo sites rápidos, seguros e que comunicam a sua mensagem com clareza, entregando-lhe total controlo.',
    Icon: Monitor
  },
  {
    id: 's2',
    title: 'Lojas Online (E-Commerce)',
    description: 'Transformo a sua ideia numa loja que vende. Foco na experiência de compra simples para o cliente e numa gestão fácil para si.',
    Icon: ShoppingBag
  },
  {
    id: 's3',
    title: 'Landing Pages',
    description: 'Páginas desenhadas com um único objetivo: converter. Ideais para as suas campanhas, lançamentos de produtos ou captação de leads.',
    Icon: LayoutTemplate
  },
  {
    id: 's4',
    title: 'SEO & Otimização',
    description: 'Não basta ter um site, é preciso ser encontrado. Melhoro o seu ranking no Google para atrair tráfego qualificado para o seu negócio.',
    Icon: BarChart
  },
  {
    id: 's5',
    title: 'Manutenção & Suporte',
    description: 'Garanta a estabilidade do seu negócio. Alojamento, backups diários, emails profissionais e atualizações técnicas, tudo gerido por mim.',
    Icon: Server
  }
];

export const PROJECTS: Project[] = [
  {
    id: 3,
    title: 'Atelier Botânico',
    category: 'E-Commerce',
    imageUrl: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=85&w=1200&auto=format&fit=crop&fm=webp',
    description: 'Uma loja online elegante para um estúdio de design floral, focada na experiência visual e na facilidade de compra.',
    client: 'Atelier Botânico',
    year: '2024',
    services: ['Web Design', 'Shopify', 'SEO'],
    challenge: 'O cliente necessitava de transpor a beleza e delicadeza dos seus arranjos florais para o ambiente digital, sem perder a funcionalidade e a rapidez de carregamento em mobile.',
    solution: 'Desenvolvi uma interface minimalista onde as fotografias são as protagonistas, com um sistema de agendamento de entregas personalizado e integração com Instagram Shopping.',
    gallery: [
      'https://images.unsplash.com/photo-1563241527-96a9cd7cc362?q=85&w=800&auto=format&fit=crop&fm=webp',
      'https://images.unsplash.com/photo-1596001248555-46743953496c?q=85&w=800&auto=format&fit=crop&fm=webp',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=85&w=800&auto=format&fit=crop&fm=webp'
    ],
    stats: [
      { label: 'Aumento de Vendas', value: '+45%' },
      { label: 'Tempo no Site', value: '3m 20s' },
      { label: 'Conversão Mobile', value: '2.8%' }
    ],
    testimonial: {
      text: "A delicadeza que queríamos transmitir foi captada na perfeição. As encomendas online duplicaram no primeiro mês.",
      author: "Sofia Martins",
      role: "Fundadora"
    }
  },
  {
    id: 5,
    title: 'Curso de Fotografia Master',
    category: 'Landing Page',
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=85&w=1200&auto=format&fit=crop&fm=webp',
    description: 'Uma Landing Page de alta conversão para o lançamento de um curso online de fotografia profissional.',
    client: 'Studio Luz',
    year: '2024',
    services: ['Landing Page', 'Email Marketing', 'Analytics'],
    challenge: 'Captar leads num mercado competitivo, garantindo que o valor do curso fosse percebido imediatamente para justificar o preço premium.',
    solution: 'Desenvolvi uma narrativa visual forte, com provas sociais estratégicas, vídeo em destaque e um fluxo de compra sem fricção em apenas 2 cliques.',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=85&w=800&auto=format&fit=crop&fm=webp',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=85&w=800&auto=format&fit=crop&fm=webp'
    ],
    stats: [
      { label: 'Taxa de Conversão', value: '4.2%' },
      { label: 'ROI da Campanha', value: '350%' },
      { label: 'Alunos Inscritos', value: '150+' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "O processo com o Alexandre foi de uma clareza incrível. Senti-me verdadeiramente acompanhada e o resultado final foi exatamente o que precisava para o meu negócio arrancar. Recomendo a 100%.",
    author: "Ana Silva",
    role: "Fundadora, Bloom Studio"
  },
  {
    text: "Já tinha trabalhado com agências grandes, mas a atenção ao detalhe que encontrei aqui foi superior. O site ficou rápido, bonito e, o mais importante, as vendas aumentaram.",
    author: "Ricardo Gomes",
    role: "CEO, Tech Solutions"
  },
  {
    text: "A capacidade de transformar ideias vagas numa estratégia digital sólida é impressionante. O Alexandre não fez apenas o que pedi, fez o que o meu negócio precisava.",
    author: "Carla Mendes",
    role: "Diretora Criativa, CM Design"
  }
];

export const TESTIMONIAL = TESTIMONIALS[0]; // Fallback for types compatibility if needed

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'porque-ter-site-2025',
    title: 'Porque é que o seu negócio precisa de um website em 2025',
    excerpt: 'As redes sociais não são suficientes. Descubra porque é que a autonomia digital é o ativo mais valioso da sua marca.',
    content: `
      <p>Muitos empreendedores ainda confiam exclusivamente no Instagram ou no LinkedIn para gerir os seus negócios. "É grátis, é fácil e toda a gente lá está", dizem eles. E não estão errados. Mas há um perigo escondido nessa estratégia: <strong>você está a construir a sua casa num terreno alugado.</strong></p>
      
      <h2>A Armadilha do Algoritmo</h2>
      <p>Em 2024, vimos o alcance orgânico cair drasticamente em todas as plataformas. Aquilo que funcionava ontem, hoje exige pagamento. Quando depende apenas das redes sociais, o seu negócio está à mercê de uma mudança de algoritmo que pode, da noite para o dia, cortar o seu acesso aos seus próprios clientes.</p>
      
      <h2>Autonomia Digital</h2>
      <p>Ter um website próprio significa ter controlo. Significa que:</p>
      <ul>
        <li>Você possui a lista de contactos (emails) dos seus clientes.</li>
        <li>Você decide como apresentar o seu produto, sem limitações de formato.</li>
        <li>Você cria credibilidade instantânea. Um negócio com um domínio próprio (.pt ou .com) é percebido como mais profissional e estável.</li>
      </ul>

      <h2>O Website como Hub</h2>
      <p>Não digo para abandonar as redes sociais. Elas são excelentes canais de tráfego. O segredo está em usar as redes para <em>atrair</em> pessoas, e o seu website para <em>converter</em> e <em>fidelizar</em>. O seu site deve ser o destino final de toda a sua comunicação.</p>

      <p>Em 2025, investir num website não é apenas sobre "estar online". É sobre garantir a sustentabilidade e a independência do seu negócio a longo prazo.</p>
    `,
    date: '12 Fev 2025',
    author: 'Alexandre Godinho',
    authorRole: 'Web Strategist',
    category: 'Estratégia',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=85&w=1600&auto=format&fit=crop&fm=webp',
    readTime: '4 min de leitura',
    tags: ['Negócios', 'Estratégia Digital', 'Web Design']
  },
  {
    id: 'seo-ecommerce-guia',
    title: 'Guia de SEO para Lojas Online: O Básico que Funciona',
    excerpt: 'Não precisa de ser um especialista técnico para melhorar o ranking da sua loja no Google. Aqui estão 3 passos práticos.',
    content: `
      <p>Vender online é um jogo de visibilidade. Se tem os melhores produtos do mundo mas ninguém os encontra, o negócio não cresce. O SEO (Search Engine Optimization) pode parecer um "bicho de sete cabeças", mas os princípios básicos são lógicos e acessíveis.</p>

      <h2>1. Descrições de Produto Únicas</h2>
      <p>O erro mais comum no e-commerce é copiar a descrição do fornecedor. O Google odeia conteúdo duplicado. Se 50 lojas vendem o mesmo produto com o mesmo texto, por que razão o Google escolheria a sua?</p>
      <p><strong>Dica:</strong> Escreva descrições que falem diretamente com o seu cliente. Foque-se nos benefícios, não apenas nas características técnicas.</p>

      <h2>2. A Velocidade é Rainha</h2>
      <p>40% dos utilizadores abandonam um site que demora mais de 3 segundos a carregar. Além de perder vendas, sites lentos são penalizados pelo Google. Otimize as imagens dos seus produtos antes de as carregar.</p>

      <h2>3. Estrutura e Categorias Lógicas</h2>
      <p>Pense no seu site como um supermercado. Se os corredores não tiverem placas, o cliente perde-se e sai. Use uma estrutura de URL limpa (ex: loja.com/homem/sapatos) e certifique-se de que a navegação é intuitiva.</p>

      <p>Comece por estes três pontos e já estará à frente de 80% da concorrência.</p>
    `,
    date: '28 Jan 2025',
    author: 'Alexandre Godinho',
    authorRole: 'Web Strategist',
    category: 'E-Commerce',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=85&w=1600&auto=format&fit=crop&fm=webp',
    readTime: '6 min de leitura',
    tags: ['SEO', 'E-Commerce', 'Vendas']
  },
  {
    id: 'landing-page-que-converte',
    title: 'Anatomia de uma Landing Page de Alta Conversão',
    excerpt: 'Está a investir em anúncios mas não vê resultados? O problema pode estar na página de destino.',
    content: `
      <p>Uma Landing Page tem um único trabalho: convencer o visitante a realizar uma ação específica (comprar, inscrever-se, descarregar). Se a sua página tem menus de navegação, links para o Instagram ou textos vagos, está a perder dinheiro.</p>

      <h2>O Cabeçalho (Hero Section)</h2>
      <p>Tem 3 segundos para captar a atenção. O título deve prometer um benefício claro e imediato. Não seja "inteligente", seja claro.</p>

      <h2>Prova Social</h2>
      <p>Ninguém gosta de ser a cobaia. Inclua testemunhos, logótipos de clientes ou números (ex: "+500 alunos satisfeitos") logo abaixo da primeira secção. A confiança é a moeda de troca na internet.</p>

      <h2>Um Único Call-to-Action (CTA)</h2>
      <p>Não peça ao utilizador para "Comprar Agora" E "Seguir no Facebook". Escolha um objetivo e repita o botão várias vezes ao longo da página. Mantenha o foco.</p>

      <p>Reveja a sua landing page atual com estes pontos em mente. Muitas vezes, simplificar é a chave para vender mais.</p>
    `,
    date: '15 Jan 2025',
    author: 'Alexandre Godinho',
    authorRole: 'Web Strategist',
    category: 'Marketing',
    imageUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=85&w=1600&auto=format&fit=crop&fm=webp',
    readTime: '5 min de leitura',
    tags: ['Landing Pages', 'Marketing Digital', 'Conversão']
  },
];