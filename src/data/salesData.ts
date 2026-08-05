import { CourseModule, Testimonial, FAQItem, PlanOption, RecentSale } from '../types';

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    number: '01',
    title: 'A Virada de Chave: Por Que "A Casa Caiu" no Marketing Tradicional',
    subtitle: 'Auditoria completa dos seus erros antigos e a nova regra do jogo',
    description: 'Entenda os motivos exatos de 95% dos iniciantes perderem dinheiro com anúncios e como se posicionar de forma lucrativa imediatamente.',
    lessonsCount: 6,
    duration: '2h 15m',
    badge: 'Fundamentos',
    lessons: [
      { id: '1-1', title: 'A ilusão do tráfego barato e por que o mercado mudou', duration: '18 min', type: 'video' },
      { id: '1-2', title: 'O Diagnóstico de Ouro: Identificando gargalos na sua operação', duration: '24 min', type: 'video' },
      { id: '1-3', title: 'Posicionamento Inabalável: Como se destacar sem concorrência', duration: '22 min', type: 'video' },
      { id: '1-4', title: 'Planilha de Cálculo de ROI e Projeção de Faturamento', duration: '15 min', type: 'pdf', isBonus: true },
      { id: '1-5', title: 'Configurando seu ambiente de trabalho profissional', duration: '26 min', type: 'video' },
      { id: '1-6', title: 'Checklist da Primeira Semana de Implementação', duration: '10 min', type: 'pdf' },
    ]
  },
  {
    id: 2,
    number: '02',
    title: 'A Máquina de Tráfego Direct & Picos de Vendas',
    subtitle: 'Meta Ads, Google Ads e Tik Tok Ads com ROI comprovado',
    description: 'Aprenda a subir campanhas altamente otimizadas com orçamento baixo e escala previsível sem medo de bloqueios.',
    lessonsCount: 8,
    duration: '4h 30m',
    badge: 'Tráfego Pago',
    lessons: [
      { id: '2-1', title: 'Estruturação de Conta sem Risco de Bloqueio (Matriz Antiban)', duration: '35 min', type: 'video' },
      { id: '2-2', title: 'Criação de Criativos "A Casa Caiu" que Param o Feed em 3s', duration: '40 min', type: 'video' },
      { id: '2-3', title: 'Copywriting Hipnótico para Anúncios de Alta Conversão', duration: '30 min', type: 'video' },
      { id: '2-4', title: 'Pixel & CAPI 100% Otimizados para Coleta de Dados', duration: '25 min', type: 'video' },
      { id: '2-5', title: 'O Algoritmo Secreto: Como Gastar R$ 20/dia e Gerar Vendas', duration: '32 min', type: 'video' },
      { id: '2-6', title: 'Otimização, Escala Horizontal e Escala Vertical', duration: '45 min', type: 'video' },
      { id: '2-7', title: 'Pack com 25 Templates de Criativos Editáveis no Canva', duration: 'Recurso', type: 'template', isBonus: true },
      { id: '2-8', title: 'Análise Ao Vivo de Campanhas Reais dos Alunos', duration: '45 min', type: 'live' },
    ]
  },
  {
    id: 3,
    number: '03',
    title: 'Scripts Secretos de Conversão no WhatsApp & Direct',
    subtitle: 'Como fechar 7 a cada 10 leads sem precisar parecer vendedor chato',
    description: 'O método passo a passo de abordagem, quebra de objeções instantânea e fechamento rápido.',
    lessonsCount: 7,
    duration: '3h 10m',
    badge: 'Conversão 1:1',
    lessons: [
      { id: '3-1', title: 'A Psicologia por trás do Fechamento de Vendas Rápido', duration: '25 min', type: 'video' },
      { id: '3-2', title: 'O Script de 4 Passos para Abordagem e Aquecimento de Lead', duration: '28 min', type: 'video' },
      { id: '3-3', title: 'Matador de Objeções: "Está caro" ou "Vou falar com o sócio/esposa"', duration: '35 min', type: 'video' },
      { id: '3-4', title: 'Automações Inteligentes sem Perder o Toque Humano', duration: '22 min', type: 'video' },
      { id: '3-5', title: 'Audio Scripts Prontos: O tom de voz perfeito que gera PIX imediato', duration: '20 min', type: 'template' },
      { id: '3-6', title: 'Funil de Recuperação de Carrinho e Leads Frios', duration: '30 min', type: 'video' },
      { id: '3-7', title: 'Gatilhos de Urgência e Escassez que Forçam Decisão', duration: '30 min', type: 'video' },
    ]
  },
  {
    id: 4,
    number: '04',
    title: 'Mentoria VIP: Estrutura de Escala & Acompanhamento 1:1',
    subtitle: 'Acesso Direto aos Mentores para Validação de Estratégia',
    description: 'Módulo exclusivo para membros da Mentoria VIP. Encontros quinzenais, suporte individual por WhatsApp e revisão de funil.',
    lessonsCount: 5,
    duration: '6h 00m',
    badge: 'Mentoria VIP EXCLUSIVO 🔥',
    lessons: [
      { id: '4-1', title: 'Onboarding Individual: Análise da Sua Operação Atual', duration: '1h 00m', type: 'live' },
      { id: '4-2', title: 'Plano de Ação Personalizado para Buscar os Primeiros 10k/mês', duration: '1h 15m', type: 'live' },
      { id: '4-3', title: 'Auditoria Quinzenal de Métricas e Ajuste de Velas', duration: '1h 30m', type: 'live' },
      { id: '4-4', title: 'Acesso ao Grupo Secreto do WhatsApp de Networking e Parcerias', duration: 'Comunidade', type: 'pdf' },
      { id: '4-5', title: 'Sessão Mastermind: Como Contratar e Delegar para Crescer', duration: '2h 15m', type: 'video' },
    ]
  },
  {
    id: 5,
    number: '05',
    title: 'Super Bônus de Lançamento (Valor: R$ 2.997 — HOJE GRÁTIS)',
    subtitle: 'Ferramentas, scripts, templates e documentos prontos para copiar e colar',
    description: 'Tudo o que você precisa para economizar meses de trabalho e começar hoje mesmo com estrutura profissional.',
    lessonsCount: 5,
    duration: 'Material Pronto',
    badge: 'Bônus Grátis',
    lessons: [
      { id: '5-1', title: 'Bônus 1: Pack de Páginas de Vendas de Alta Conversão (Elementor/WordPress)', duration: 'Template', type: 'template', isBonus: true },
      { id: '5-2', title: 'Bônus 2: Gerador Automático de Copy com Prompts Prontos', duration: 'Ferramenta', type: 'pdf', isBonus: true },
      { id: '5-3', title: 'Bônus 3: Modelos de Contratos e Propostas Comerciais', duration: 'Documento', type: 'pdf', isBonus: true },
      { id: '5-4', title: 'Bônus 4: Treinamento "Vendas Orgânicas no TikTok & Reels"', duration: '2h 00m', type: 'video', isBonus: true },
      { id: '5-5', title: 'Bônus 5: Gravado Masterclass "Como Faturar R$ 100k no Primeiro Lançamento"', duration: '2h 30m', type: 'video', isBonus: true },
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Mateus Albuquerque',
    role: 'Aluno da Mentoria VIP',
    location: 'Belo Horizonte - MG',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultText: '+R$ 48.200 em 35 dias',
    resultBadge: '4.8x ROI',
    quote: 'Eu passei 6 meses tentando vender como afiliado e dropshipping, só perdendo dinheiro no Facebook Ads. Quando entrei na Mentoria "A Casa Caiu", no primeiro encontro os mentores identificaram que minha oferta estava errada. Mudei em 2 dias e o PIX começou a cair sem parar!',
    category: 'infoprodutos',
    hasAudio: true,
    audioDuration: '0:42'
  },
  {
    id: '2',
    name: 'Carolina Mendes',
    role: 'Aluna do Curso + Mentoria',
    location: 'São Paulo - SP',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultText: '+R$ 29.500 no primeiro mês',
    resultBadge: 'Primeiros R$ 10k em 12 dias',
    quote: 'A melhor parte é a mentoria ao vivo! Ter alguém experiente olhando sua tela, corrigindo o anúncio e dizendo "aperta esse botão" tira todo o medo de errar. Não é só teoria, é execução guiada.',
    category: 'servicos',
    hasAudio: true,
    audioDuration: '0:55'
  },
  {
    id: '3',
    name: 'Rodrigo Fontes',
    role: 'Membro da Comunidade A Casa Caiu',
    location: 'Curitiba - PR',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultText: 'Escalou de R$ 5k para R$ 62k/mês',
    resultBadge: 'Sucesso e-Commerce',
    quote: 'O Script de WhatsApp do Módulo 3 pagou o valor da mentoria em menos de 24 horas. Fechei 4 clientes de ticket alto que antes estavam empacados no meu funil.',
    category: 'e-commerce'
  },
  {
    id: '4',
    name: 'Gabriel Siqueira',
    role: 'Aluno do Curso Completo',
    location: 'Goiânia - GO',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    resultText: '+R$ 18.900 nos primeiros 20 dias',
    resultBadge: 'Afiliado Pro',
    quote: 'A didática é direto ao ponto, sem enrolação e sem papo furado. Os bônus de templates prontos me economizaram pelo menos 3 semanas de trabalho.',
    category: 'afiliados'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'Para quem é o Curso e a Mentoria "A Casa Caiu"?',
    answer: 'É para qualquer pessoa que quer iniciar ou escalar um negócio digital lucrativo. Serve tanto para iniciantes do zero que nunca subiram um anúncio, quanto para quem já vende mas está estagnado e quer acompanhamento direto de mentores para escalar para 5 dígitos mensais.',
    category: 'geral'
  },
  {
    id: '2',
    question: 'Como funciona a Mentoria VIP ao vivo?',
    answer: 'A Mentoria VIP conta com encontros semanais em grupo fechado no Zoom, além de um canal direto de acompanhamento via WhatsApp. Você pode compartilhar sua tela, mostrar suas campanhas, pedir análise de copy e tirar dúvidas com os mentores em tempo real.',
    category: 'mentoria'
  },
  {
    id: '3',
    question: 'E se eu não tiver muito tempo para estudar?',
    answer: 'Todas as aulas do curso são gravadas em formato direto ao ponto (10 a 25 minutos por aula) com checklists práticos. Dedicando de 30 a 45 minutos por dia você consegue implementar a estrutura na primeira semana.',
    category: 'geral'
  },
  {
    id: '4',
    question: 'Quais são as formas de pagamento disponíveis?',
    answer: 'Aceitamos PIX à vista com desconto especial, Cartão de Crédito em até 12x (podendo utilizar 2 cartões), ou Boleto Bancário. O acesso é liberado instantaneamente após a confirmação do pagamento no sistema.',
    category: 'pagamento'
  },
  {
    id: '5',
    question: 'Como funciona a Garantia Incondicional de 7 dias?',
    answer: 'Se dentro de 7 dias você assistir às aulas, participar dos primeiros encontros e achar por qualquer motivo que o conteúdo não é para você, basta enviar um e-mail ou mensagem no WhatsApp da equipe. Devolvemos 100% do seu dinheiro, sem burocracia.',
    category: 'garantia'
  },
  {
    id: '6',
    question: 'Por quanto tempo terei acesso ao curso e às gravações?',
    answer: 'No Plano Curso Completo você tem 1 ano de acesso ilimitado com atualizações. No Plano Mentoria VIP, você recebe 1 ano de curso + 6 meses de acompanhamento quinzenal com os mentores.',
    category: 'geral'
  }
];

export const PLAN_OPTIONS: PlanOption[] = [
  {
    id: 'curso',
    title: 'Curso Completo "A Casa Caiu"',
    badge: 'Acesso Imediato',
    popular: false,
    originalPrice: 997,
    currentPrice: 297,
    installments: {
      count: 12,
      value: 29.64
    },
    description: 'Acesso completo ao treinamento gravado com todos os módulos, templates e bônus de lançamento.',
    ctaText: 'Quero Garantir o Curso (R$ 297)',
    features: [
      { text: 'Acesso por 1 Ano a Todos os Módulos Gravados', included: true },
      { text: 'Tráfego Pago (Meta, Google e TikTok)', included: true },
      { text: 'Scripts Prontos de WhatsApp e Vendas', included: true },
      { text: 'Pack de 25 Templates no Canva + Páginas Prontas', included: true },
      { text: 'Suporte por E-mail e Comunidade de Alunos', included: true },
      { text: 'Mentoria Individual e Análise de Campanhas 1:1', included: false },
      { text: 'Encontros Quinzenais Ao Vivo no Zoom com Mentores', included: false },
      { text: 'Grupo Exclusivo VIP de WhatsApp com os Criadores', included: false },
    ]
  },
  {
    id: 'mentoria_vip',
    title: 'Curso + Mentoria VIP Acompanhada',
    badge: 'OFERTA IMPERDÍVEL 🔥 - VAGAS LIMITADAS',
    popular: true,
    originalPrice: 2997,
    currentPrice: 497,
    installments: {
      count: 12,
      value: 49.52
    },
    description: 'Tudo do Curso Completo + 6 meses de mentoria quinzenal ao vivo, suporte 1:1 e análise direta do seu projeto.',
    ctaText: 'Quero Mentoria VIP + Curso (Apenas 12x R$ 49,52)',
    features: [
      { text: 'Acesso Vitalício ao Curso Completo + Atualizações', included: true, highlight: true },
      { text: '6 Meses de Mentoria Quinzenal Ao Vivo no Zoom', included: true, highlight: true },
      { text: 'Análise 1:1 da Sua Estrutura de Vendas e Anúncios', included: true, highlight: true },
      { text: 'Grupo VIP Secreto no WhatsApp com os Mentores', included: true, highlight: true },
      { text: 'Todos os Módulos do Curso Gravado + Bônus Prontos', included: true },
      { text: 'Pack de Templates de Páginas e Prompts IA', included: true },
      { text: 'Garantia Incondicional de 7 Dias Riscos Zero', included: true },
      { text: 'Certificado Oficial de Mentorado A Casa Caiu', included: true },
    ]
  }
];

export const RECENT_SALES: RecentSale[] = [
  { id: '1', name: 'Lucas S.', city: 'São Paulo', state: 'SP', planName: 'Mentoria VIP + Curso', timeAgo: 'há 14 segundos', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80' },
  { id: '2', name: 'Mariana R.', city: 'Rio de Janeiro', state: 'RJ', planName: 'Mentoria VIP + Curso', timeAgo: 'há 42 segundos', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { id: '3', name: 'Felipe M.', city: 'Curitiba', state: 'PR', planName: 'Curso Completo A Casa Caiu', timeAgo: 'há 1 minuto', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80' },
  { id: '4', name: 'Beatriz T.', city: 'Belo Horizonte', state: 'MG', planName: 'Mentoria VIP + Curso', timeAgo: 'há 2 minutos', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80' },
  { id: '5', name: 'Renato K.', city: 'Porto Alegre', state: 'RS', planName: 'Mentoria VIP + Curso', timeAgo: 'há 3 minutos', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
];
