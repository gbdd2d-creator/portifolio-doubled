// Caminho base para assets (funciona em qualquer host por causa do base './' do Vite)
const A = (p) => import.meta.env.BASE_URL + 'assets/' + p
// URL das prévias funcionais (sites-demo servidos a partir de /public/demos)
const D = (p) => import.meta.env.BASE_URL + 'demos/' + p

/* ----------------------------- CÓDIGO ----------------------------- */
// type: 'site' (interface web) | 'sistema' (backend/app sem interface web)
// live: true  -> possui prévia funcional (iframe interativo) definida em `demo`
export const codeProjects = [
  /* ---- Demos ao vivo (modelos navegáveis pelo cliente) ---- */
  {
    title: 'Aurora · Loja Virtual',
    subtitle: 'E-commerce completo',
    desc: 'Loja online com catálogo, filtros por categoria, carrinho lateral persistente e checkout simulado. Modelo pronto para qualquer marca.',
    details:
      'E-commerce completo para marcas de moda e lifestyle. O cliente filtra produtos por categoria, adiciona ao carrinho (que persiste no navegador), ajusta quantidades e finaliza a compra num checkout com validação. Um modelo pronto para personalizar com os produtos e a identidade de cada cliente.',
    highlights: [
      'Catálogo com filtros e busca funcionais',
      'Carrinho lateral com quantidades e total, salvo no navegador',
      'Checkout simulado com validação e confirmação de pedido',
      'Layout premium 100% responsivo',
    ],
    demo: D('loja/index.html'),
    live: true,
    type: 'site',
    tags: ['E-commerce', 'HTML', 'CSS', 'JavaScript'],
    featured: true,
  },
  {
    title: 'Método Decola · Página de Vendas',
    subtitle: 'Landing de infoproduto',
    desc: 'Landing page de alta conversão para curso/infoproduto: contador de oferta, depoimentos, FAQ e checkout simulado.',
    details:
      'Página de vendas para infoprodutos e cursos online, construída para conversão. Traz contador regressivo de oferta, seções de módulos e bônus, prova social, garantia, FAQ em acordeão e um checkout simulado. Ideal para lançamentos e captura de vendas.',
    highlights: [
      'Contador regressivo de oferta funcional',
      'Módulos, bônus, depoimentos e garantia',
      'FAQ em acordeão e modal de vídeo',
      'Checkout simulado com “compra aprovada”',
    ],
    demo: D('infoproduto/index.html'),
    live: true,
    type: 'site',
    tags: ['Landing page', 'Copy', 'Conversão'],
    featured: true,
  },
  {
    title: 'Studio Nórdico · Portfólio',
    subtitle: 'Portfólio criativo',
    desc: 'Modelo de portfólio para designers e criativos: tema claro/escuro, galeria com modal e formulário de contato.',
    details:
      'Modelo de portfólio para profissionais criativos (designers, fotógrafos, estúdios). Tem alternância de tema claro/escuro, galeria de projetos em grid com modal de detalhes, filtro por categoria, seção sobre e formulário de contato com validação.',
    highlights: [
      'Tema claro/escuro com preferência salva',
      'Galeria com filtro e modal de projeto',
      'Animações de entrada ao rolar',
      'Formulário de contato com validação',
    ],
    demo: D('portfolio/index.html'),
    live: true,
    type: 'site',
    tags: ['Portfólio', 'Dark mode', 'JavaScript'],
  },
  {
    title: 'Nexus · Painel + Login',
    subtitle: 'Dashboard administrativo',
    desc: 'Sistema com tela de login e painel de gestão: KPIs, gráficos, tabela de pedidos e navegação entre seções.',
    details:
      'Modelo de sistema/SaaS com tela de login que leva a um dashboard administrativo. Inclui cards de indicadores, gráficos (receita e canais), tabela de pedidos com ordenação e paginação, tema claro/escuro e navegação entre seções. Ótimo para apresentar áreas de cliente e painéis internos.',
    highlights: [
      'Fluxo login → dashboard → logout',
      'Gráficos e KPIs com dados dinâmicos',
      'Tabela com ordenação e paginação',
      'Tema claro/escuro e menu responsivo',
    ],
    demo: D('painel/login.html'),
    live: true,
    type: 'site',
    tags: ['Dashboard', 'SaaS', 'Chart.js'],
    featured: true,
  },
  {
    title: 'Trattoria Bella · Restaurante',
    subtitle: 'Restaurante & delivery',
    desc: 'Site de restaurante com cardápio por categorias, sacola de pedido e reserva de mesa.',
    details:
      'Modelo para restaurantes, pizzarias e delivery. O cliente navega pelo cardápio em abas, monta a sacola de pedido (com total em tempo real) e pode reservar mesa por formulário. Visual acolhedor e apetitoso, pronto para personalizar com o cardápio real.',
    highlights: [
      'Cardápio por categorias (abas) funcional',
      'Sacola de pedido com contador e total',
      'Reserva de mesa com validação',
      'Seções de história, destaques e localização',
    ],
    demo: D('restaurante/index.html'),
    live: true,
    type: 'site',
    tags: ['Restaurante', 'Delivery', 'JavaScript'],
  },
  {
    title: 'Vida Plena · Clínica',
    subtitle: 'Saúde & bem-estar',
    desc: 'Site de clínica com especialidades, equipe médica e agendamento online com grade de horários.',
    details:
      'Modelo para clínicas, consultórios e profissionais de saúde. Apresenta especialidades, equipe, convênios e um agendamento online com grade de horários clicável. Paleta que transmite confiança e cuidado, com FAQ e contato.',
    highlights: [
      'Especialidades e equipe médica',
      'Agendamento com grade de horários clicável',
      'FAQ em acordeão e convênios',
      'Design confiável e responsivo',
    ],
    demo: D('clinica/index.html'),
    live: true,
    type: 'site',
    tags: ['Saúde', 'Agendamento', 'Institucional'],
  },
  {
    title: 'Lar Ideal · Imobiliária',
    subtitle: 'Imóveis & corretores',
    desc: 'Portal imobiliário com busca e filtros reais, favoritos e modal de imóvel com galeria e agendamento de visita.',
    details:
      'Modelo para imobiliárias e corretores. Traz busca com filtros (operação, tipo, local, preço, quartos, vagas) que filtram os imóveis de verdade, favoritar imóveis, e um modal de detalhes com galeria de fotos e agendamento de visita. Visual de alto padrão.',
    highlights: [
      'Busca e filtros que funcionam de verdade',
      'Favoritar imóveis (toggle)',
      'Modal com galeria e agendamento de visita',
      'Formulário “anuncie seu imóvel”',
    ],
    demo: D('imobiliaria/index.html'),
    live: true,
    type: 'site',
    tags: ['Imobiliária', 'Filtros', 'JavaScript'],
  },
  {
    title: 'Navalha & Cia · Barbearia',
    subtitle: 'Barbearia & salão',
    desc: 'Site dark de barbearia com agendamento por horário, galeria com lightbox, equipe e planos.',
    details:
      'Modelo para barbearias e salões. Estética dark premium com fluxo de agendamento (serviço → profissional → data → horário) numa grade clicável, galeria de cortes com lightbox, equipe, planos de assinatura e contato via WhatsApp.',
    highlights: [
      'Agendamento por grade de horários',
      'Galeria de cortes com lightbox',
      'Serviços, equipe e planos',
      'Estética dark premium e responsiva',
    ],
    demo: D('barbearia/index.html'),
    live: true,
    type: 'site',
    tags: ['Barbearia', 'Agendamento', 'Dark'],
  },

  {
    title: 'Lygllyz Tabacaria',
    subtitle: 'Smoke culture & e-commerce',
    desc: 'Loja de tabacaria com tema místico, catálogo por categorias, carrinho de compras e finalização de pedido direto no WhatsApp.',
    details:
      'Loja online para uma tabacaria com estética smoke culture (verde neon + roxo). O cliente navega pelo catálogo por categorias, monta o carrinho e finaliza o pedido direto no WhatsApp da loja. Tem tema claro/escuro, destaques com promoções e toda a configuração centralizada num único arquivo, fácil de editar.',
    highlights: [
      'Catálogo por categorias com destaques e promoções',
      'Carrinho de compras com pedido finalizado no WhatsApp',
      'Tema claro/escuro e identidade visual própria (mascote camaleão)',
      'Configuração centralizada: produtos e contatos num único arquivo',
    ],
    image: A('code/tabacaria-lygllyz.webp'),
    type: 'site',
    tags: ['E-commerce', 'WhatsApp', 'JavaScript'],
    featured: true,
  },
  {
    title: 'Financeiro',
    subtitle: 'App de controle financeiro',
    desc: 'App PWA para organizar ganhos e gastos: login com Google, gráficos por categoria, sincronização na nuvem e instalável no Android.',
    details:
      'Aplicativo de controle financeiro pessoal que funciona no navegador e pode ser instalado no celular Android (PWA). Tem login com Google, resumo mensal de ganhos, gastos e saldo, separação entre gastos fixos e extras, categorias personalizadas e gráficos de gastos por categoria e de evolução dos últimos 6 meses. Os dados ficam salvos na nuvem (Firestore) e sincronizam entre celular e PC.',
    highlights: [
      'Login com Google e dados sincronizados na nuvem (Firestore)',
      'Gráficos de gastos por categoria e ganhos × gastos (6 meses)',
      'Gastos fixos vs. extras e categorias personalizadas',
      'Instalável no Android como PWA, com funcionamento offline',
    ],
    image: A('code/financeiro.webp'),
    type: 'site',
    tags: ['PWA', 'Firebase', 'JavaScript'],
    featured: true,
  },
  {
    title: 'LYGLLYZ Outlet',
    subtitle: 'E-commerce streetwear',
    desc: 'Loja multimarcas de streetwear com catálogo, carrinho, busca, modo claro/escuro e checkout. Integração com gateways de pagamento e Firebase.',
    details:
      'Loja online completa para uma marca de streetwear. O cliente navega por categorias, busca produtos, monta o carrinho e finaliza a compra. O projeto trabalha integração com gateways de pagamento e com o Firebase para dados, além de alternância entre tema claro e escuro.',
    highlights: [
      'Catálogo com categorias, busca e carrinho de compras',
      'Checkout com integração de gateways de pagamento',
      'Tema claro/escuro e layout 100% responsivo',
      'Dados e back-end com Firebase',
    ],
    image: A('code/lygllyz-outlet.webp'),
    type: 'site',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Pagamentos'],
    featured: true,
  },
  {
    title: 'Celo3D',
    subtitle: 'Impressão 3D sob encomenda',
    desc: 'Site para serviço de impressão 3D: o cliente envia o modelo ou a ideia e recebe orçamento. Fluxo de pedido e seções de serviços e dúvidas.',
    details:
      'Site de um serviço de impressão 3D sob encomenda. O cliente descreve a peça, envia o link do modelo ou o próprio arquivo e recebe um orçamento. Construído com React + Vite + Tailwind, com fluxo de pedido claro e seções de serviços, vantagens e dúvidas frequentes.',
    highlights: [
      'Fluxo de orçamento: descrição, link do modelo ou upload',
      'Seções de serviços, diferenciais e FAQ',
      'Interface moderna em React + Vite + Tailwind',
      'Deploy em produção na Vercel',
    ],
    image: A('code/celo3d.webp'),
    type: 'site',
    tags: ['React', 'Vite', 'Tailwind'],
    featured: true,
  },
  {
    title: 'MAXCAR Garage',
    subtitle: 'Estética automotiva',
    desc: 'Site institucional com agendamento online para estética automotiva: serviços, galeria, programa de fidelidade e contato direto via WhatsApp.',
    details:
      'Site institucional para um negócio de estética automotiva. Apresenta os serviços, galeria de trabalhos e um programa de fidelidade ("a cada 10 lavagens, 1 grátis"). Tem agendamento online e contato direto via WhatsApp, com configurações fáceis de editar.',
    highlights: [
      'Agendamento online e botão flutuante de WhatsApp',
      'Seções de serviços, galeria e fidelidade',
      'Configuração simples (textos centralizados no código)',
      'Visual escuro com acento dourado',
    ],
    image: A('code/maxcar.webp'),
    type: 'site',
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
  },
  {
    title: 'CarStreet',
    subtitle: 'Landing de concessionária',
    desc: 'Landing page de concessionária com slider de veículos em destaque, layout imersivo e foco em conversão.',
    details:
      'Landing page para concessionária / venda de veículos, com um slider de carros em destaque e um layout imersivo pensado para conversão. O foco do projeto foi a composição visual da hero e a navegação entre os veículos.',
    highlights: [
      'Slider de veículos em destaque',
      'Hero imersiva com tipografia forte',
      'Layout focado em conversão',
    ],
    image: A('code/carstreet.webp'),
    type: 'site',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Designer Guide',
    subtitle: 'Landing de curso de design',
    desc: 'Landing page para curso de Photoshop / design gráfico, construída com stack React moderna e componentes shadcn/ui.',
    details:
      'Landing page para um curso de Photoshop e design gráfico, com proposta de valor, seções de conteúdo e chamada para ação. Construída com uma stack React moderna usando componentes shadcn/ui.',
    highlights: [
      'Hero com proposta de valor e CTA',
      'Componentes reutilizáveis com shadcn/ui',
      'Stack moderna em React + Vite',
    ],
    image: A('code/darkblue.webp'),
    type: 'site',
    tags: ['React', 'Vite', 'shadcn/ui'],
  },
  {
    title: 'Acervo de Design',
    subtitle: 'Biblioteca de recursos',
    desc: 'Site-acervo de recursos de design: organização de materiais, navegação por categorias e visual limpo.',
    details:
      'Site que funciona como acervo / biblioteca de recursos de design, com materiais organizados por categorias e navegação limpa. Pensado para encontrar e acessar recursos rapidamente.',
    highlights: [
      'Organização de recursos por categorias',
      'Navegação rápida e visual limpo',
      'Layout responsivo',
    ],
    image: A('code/acervo.webp'),
    type: 'site',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Organizador de Rotina',
    subtitle: 'Produtividade',
    desc: 'Aplicação para organizar tarefas e rotina diária, com foco em usabilidade.',
    details:
      'Aplicação de produtividade para organizar tarefas e a rotina do dia a dia. O foco foi a usabilidade: registrar, acompanhar e concluir tarefas de forma simples e direta.',
    highlights: [
      'Cadastro e acompanhamento de tarefas',
      'Foco em usabilidade e clareza',
      'Interface responsiva',
    ],
    image: A('code/organizador.webp'),
    type: 'site',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Register UI',
    subtitle: 'Tela de cadastro',
    desc: 'Estudo de interface de cadastro com validação visual e foco em UX.',
    details:
      'Estudo de interface (UI) de uma tela de cadastro, explorando layout, validação visual dos campos e boas práticas de experiência do usuário.',
    highlights: [
      'Formulário de cadastro com validação visual',
      'Composição e hierarquia de UI',
      'Foco em experiência do usuário',
    ],
    image: A('code/register.webp'),
    type: 'site',
    tags: ['HTML', 'CSS'],
  },

  {
    title: 'WinGame Optimizer',
    subtitle: 'Otimizador Windows para gamers',
    desc: 'Aplicativo desktop (Electron + React) que otimiza o Windows para jogos e trabalho: perfis prontos, monitor em tempo real e reversão segura. Distribuído como instalador.',
    details:
      'Otimizador completo do Windows para gamers, com interface minimalista em modo escuro (tema claro disponível). Organiza as otimizações em abas (Sistema, Rede, GPU, Energia, Debloat, Serviços, Armazenamento, Privacidade), cada uma explicando o que faz, com nível de risco e impacto. Traz perfis prontos (Competitivo, Casual, Streaming), monitor de performance em tempo real com gráfico histórico, criação de pontos de restauração e verificação de drivers. Tudo é reversível e o app é distribuído como instalador (.exe).',
    highlights: [
      'Otimizações em abas com nível de risco, impacto e botão de reverter',
      'Perfis prontos: Competitivo, Casual e Streaming',
      'Monitor de performance em tempo real com gráfico histórico',
      'Pontos de restauração e verificação de drivers',
    ],
    image: A('code/wingame.webp'),
    type: 'sistema',
    tags: ['Electron', 'React', 'TypeScript', 'Desktop'],
    featured: true,
  },
  {
    title: 'Otimizador Windows',
    subtitle: 'Sistema de otimização',
    desc: 'Aplicação com interface gráfica (PowerShell + WPF) para otimizar Windows 10/11 com segurança e reversibilidade, sem instalar nada. Backups e logs integrados.',
    details:
      'Aplicação desktop com interface gráfica (PowerShell + WPF) para otimizar o Windows 10/11 com foco em desempenho para jogos e trabalho. Não instala nada e usa apenas recursos nativos do Windows. Todas as alterações são seguras e reversíveis, com backups e logs gerados automaticamente.',
    highlights: [
      'Interface gráfica em PowerShell + WPF',
      'Otimizações seguras e reversíveis',
      'Não instala nada — usa recursos nativos do Windows',
      'Backups e logs automáticos',
    ],
    icon: 'Gauge',
    type: 'sistema',
    tags: ['PowerShell', 'WPF', 'Windows'],
  },
  {
    title: 'Bot de Ofertas · WhatsApp',
    subtitle: 'Automação',
    desc: 'Bot em Node.js (whatsapp-web.js) que dispara ofertas automaticamente para grupos/contatos, com painel de configuração e templates.',
    details:
      'Bot de automação em Node.js (whatsapp-web.js) que dispara ofertas automaticamente para grupos e contatos do WhatsApp. Conta com painel de configuração e sistema de templates para personalizar as mensagens.',
    highlights: [
      'Envio automático de ofertas no WhatsApp',
      'Painel de configuração',
      'Sistema de templates de mensagem',
      'Construído em Node.js',
    ],
    icon: 'Bot',
    type: 'sistema',
    tags: ['Node.js', 'Automação', 'WhatsApp'],
  },
  {
    title: 'AutoClick Minecraft',
    subtitle: 'Utilitário desktop',
    desc: 'Autoclicker para PvP em Python com CPS configurável, modo humanizado, tecla de atalho e overlay flutuante na tela.',
    details:
      'Utilitário desktop em Python para PvP de Minecraft. Permite configurar o CPS livremente, tem modo "humanizado" que varia os cliques para parecer natural, liga/desliga por tecla do teclado ou botão do mouse e mostra um overlay flutuante na tela. Distribuído como executável, sem precisar instalar Python.',
    highlights: [
      'CPS configurável com modo humanizado',
      'Toggle por tecla do teclado ou botão do mouse',
      'Overlay flutuante com botão ligar/desligar',
      'Interface gráfica em Tkinter, distribuído como .exe',
    ],
    icon: 'MousePointerClick',
    type: 'sistema',
    tags: ['Python', 'Tkinter', 'Desktop'],
  },
  {
    title: 'Bot de Ofertas · Telegram',
    subtitle: 'Automação',
    desc: 'Bot em Python para envio automatizado de ofertas no Telegram, com sistema de templates e configuração simples.',
    details:
      'Bot em Python para envio automatizado de ofertas no Telegram. Tem sistema de templates e configuração simples, facilitando disparar promoções de forma recorrente.',
    highlights: [
      'Envio automatizado de ofertas no Telegram',
      'Sistema de templates',
      'Configuração simples',
      'Construído em Python',
    ],
    icon: 'Send',
    type: 'sistema',
    tags: ['Python', 'Telegram', 'Automação'],
  },
]

/* ----------------------------- DESIGN ----------------------------- */
export const designProjects = [
  { title: 'Thumbnail · Fortnite', cat: 'Thumbnail', image: A('design/thumb-fortnite.webp') },
  { title: 'Thumbnail · CS2', cat: 'Thumbnail', image: A('design/thumb-cs2.webp') },
  { title: 'Rio Capital', cat: 'Arte / Identidade', image: A('design/rio-capital.webp') },
  { title: 'Vila City PVP · Logo', cat: 'Logo', image: A('design/vila-city-logo.webp') },
  { title: 'LYGLLYZ · Perfil', cat: 'Branding', image: A('design/lygllyz-perfil.webp') },
  { title: 'Banner Double D', cat: 'Banner', image: A('design/banner-doubled.webp') },
  { title: 'Double’D Store · Pagamentos', cat: 'Social', image: A('design/pagamentos-store.webp') },
  { title: 'Double’D Store · Tabela de Preços', cat: 'Social', image: A('design/tabela-precos.webp') },
  { title: 'Capa · Edição de Vídeo', cat: 'Capa', image: A('design/capa-editor-video.webp') },
  { title: 'Peça de Portfólio I', cat: 'Arte', image: A('design/design-portfolio-1.webp') },
  { title: 'Peça de Portfólio II', cat: 'Arte', image: A('design/design-portfolio-2.webp') },
  { title: 'Estudo de Arte I', cat: 'Arte', image: A('design/art-934.webp') },
  { title: 'Estudo de Arte II', cat: 'Arte', image: A('design/art-233.webp') },
  { title: 'Estudo de Arte III', cat: 'Arte', image: A('design/art-223.webp') },
  { title: 'Design · vxlgogb I', cat: 'Social', image: A('design/vxlgogb-1.webp') },
  { title: 'Design · vxlgogb II', cat: 'Social', image: A('design/vxlgogb-2.webp') },
  { title: 'Design · vxlgogb III', cat: 'Social', image: A('design/vxlgogb-3.webp') },
  { title: 'Design · vxlgogb IV', cat: 'Social', image: A('design/vxlgogb-4.webp') },
  { title: 'Design · vxlgogb V', cat: 'Social', image: A('design/vxlgogb-5.webp') },
  { title: 'Design · vxlgogb VI', cat: 'Social', image: A('design/vxlgogb-6.webp') },
  { title: 'Design · vxlgogb VII', cat: 'Social', image: A('design/vxlgogb-7.webp') },
  { title: 'Design · vxlgogb VIII', cat: 'Social', image: A('design/vxlgogb-8.webp') },
]

/* ----------------------------- VÍDEO ----------------------------- */
export const videoProjects = [
  {
    title: 'Intro Animada · Double D Creator',
    desc: 'Abertura animada de marca (logo reveal) produzida no After Effects.',
    tags: ['After Effects', 'Motion', 'Logo Reveal'],
    src: A('video/intro.mp4'),
    poster: A('video/intro-poster.webp'),
  },
  {
    title: 'Webcam Motion · vxlgogb',
    desc: 'Moldura animada de webcam para transmissões e vídeos, com efeito de energia.',
    tags: ['After Effects', 'Overlay', 'Live'],
    src: A('video/webcam-motion.mp4'),
    poster: A('video/webcam-motion-poster.webp'),
  },
]

export const stats = [
  { value: '23+', label: 'Projetos de código' },
  { value: '20+', label: 'Peças de design' },
  { value: '3', label: 'Áreas de atuação' },
]
