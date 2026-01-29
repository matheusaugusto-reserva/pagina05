import { Pillar, Bonus, FAQItem, PricingTier } from './types';

export const PILLARS: Pillar[] = [
  {
    id: 1,
    title: "Nome do Pilar 01",
    subtitle: "01º Pilar",
    description: "Descreva aqui o primeiro fundamento do seu método. Explique como ele resolve uma dor específica do seu cliente.",
    tags: ["BENEFÍCIO CHAVE", "TRANSFORMAÇÃO", "RESULTADO"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Nome do Pilar 02",
    subtitle: "02º Pilar",
    description: "Explique a segunda etapa da sua metodologia. Mostre que é algo prático e aplicável.",
    tags: ["PRATICIDADE", "ESTRATÉGIA", "EFICIÊNCIA"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Nome do Pilar 03",
    subtitle: "03º Pilar",
    description: "Detalhe como essa etapa acelera os resultados ou remove barreiras comuns que o cliente enfrenta.",
    tags: ["ACELERAÇÃO", "SOLUÇÃO", "DESBLOQUEIO"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Nome do Pilar 04",
    subtitle: "04º Pilar",
    description: "Fale sobre a manutenção dos resultados ou uma ferramenta exclusiva que você entrega.",
    tags: ["FERRAMENTA", "EXCLUSIVIDADE", "MÉTODO ÚNICO"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Nome do Pilar 05",
    subtitle: "05º Pilar",
    description: "Aborde a questão financeira, ganho de tempo ou liberdade que esse pilar proporciona.",
    tags: ["LUCRO", "LIBERDADE", "ESCALA"],
    image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Nome do Pilar 06",
    subtitle: "06º Pilar",
    description: "A conclusão do método, automação ou suporte contínuo que garante o sucesso a longo prazo.",
    tags: ["AUTOMATIZAÇÃO", "SUPORTE", "SUCESSO"],
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
  }
];

export const BONUSES: Bonus[] = [
  {
    title: "Bônus Exclusivo #1",
    subtitle: "CERTIFICADO",
    description: "Descreva o primeiro bônus incrível que o cliente ganha ao comprar agora.",
    tags: [],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Bônus Exclusivo #2",
    subtitle: "MÓDULO EXTRA",
    description: "Um material complementar que agrega muito valor e remove uma objeção de compra.",
    tags: ["VALOR AGREGADO", "COMPLEMENTAR", "PREMIUM"],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Acesso Vitalício",
    subtitle: "PERMANENTE",
    description: "Garanta que o cliente terá acesso ao conteúdo para sempre, incluindo atualizações.",
    tags: ["ACESSO PERMANENTE", "ATUALIZAÇÕES", "SEGURANÇA"],
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    title: "OFERTA EXCLUSIVA",
    status: "active",
    price: "R$ 997,90",
    originalPrice: "R$ 1.997,90",
    features: [
      "Acesso vitalício ao Método Completo",
      "Todos os Bônus Exclusivos inclusos",
      "Certificado Oficial de Conclusão",
      "Ferramentas e Planilhas Práticas",
      "Material de Apoio em PDF",
      "Acesso à Comunidade de Alunos",
      "Suporte Prioritário VIP",
      "Garantia Incondicional de 7 dias"
    ],
    highlight: true
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "O que é o [Nome do Produto]?",
    answer: "É uma metodologia completa desenvolvida para ajudar você a alcançar [Resultado Desejado] de forma simples, prática e eficiente, mesmo que esteja começando do zero."
  },
  {
    question: "Para quem é este curso?",
    answer: "Para profissionais ou estudantes que desejam dominar [Habilidade Principal] e se destacar no mercado, aumentando seu faturamento e reconhecimento."
  },
  {
    question: "Preciso ter experiência prévia?",
    answer: "Não. O curso foi desenhado para levar você do nível básico ao avançado, com uma didática clara e objetiva."
  },
  {
    question: "Como funciona o suporte?",
    answer: "Você terá acesso a uma área de membros exclusiva e uma equipe de suporte dedicada para tirar todas as suas dúvidas durante a jornada."
  },
  {
    question: "Por quanto tempo terei acesso?",
    answer: "Nesta oferta especial, você garante acesso vitalício ao conteúdo e a todas as futuras atualizações do curso."
  },
  {
    question: "Serve para quem não é da área?",
    answer: "O método é focado em [Público Alvo], mas os princípios ensinados podem ser aplicados por qualquer pessoa disposta a aprender e executar."
  },
  {
    question: "E se eu não gostar do conteúdo?",
    answer: "Você tem uma garantia incondicional de 7 dias. Se achar que não é para você, devolvemos 100% do seu investimento."
  },
  {
    question: "Consigo assistir pelo celular?",
    answer: "Sim! Nossa plataforma é 100% responsiva e você pode assistir às aulas de qualquer dispositivo: celular, tablet ou computador."
  },
  {
    question: "Qual o diferencial deste método?",
    answer: "Unimos teoria e prática com ferramentas exclusivas que aceleram seus resultados, permitindo que você aplique o que aprendeu imediatamente."
  }
];