export interface TreatmentItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

/**
 * Configurações centrais de contato e identidade institucional.
 * Configuração central de identidade profissional e canais de contato.
 */
export const SITE_CONFIG = {
  professionalName: "Dra. Maria Eduarda Ferreira",
  shortName: "Dra. Mª Eduarda Ferreira",
  role: "Cirurgiã-Dentista",
  services: "Implantodontia • Cirurgia Oral Menor • Reabilitação • Saúde • Estética",
  cro: "CRO-PE 21996",
  whatsappNumber: "5581989505920",
  whatsappDisplay: "(81) 98950-5920",
  instagramHandle: "@dra.meduardafeerreira",
  instagramUrl: "https://www.instagram.com/dra.meduardafeerreira/",
  defaultWhatsappMessage:
    "Olá, Dra. Maria Eduarda! Conheci seu site e gostaria de agendar uma avaliação odontológica.",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre a Doutora", href: "#sobre" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "implantodontia",
    title: "Implantodontia",
    description: "Planejamento e reabilitação com implantes dentários.",
    image: "/images/tratamento-implantes.jpg",
    imageAlt: "Planejamento digital para avaliação de implantes dentários",
    whatsappMessage:
      "Olá, Dra. Maria Eduarda! Gostaria de saber mais sobre Implantodontia e agendar uma avaliação.",
  },
  {
    id: "cirurgia-oral-menor",
    title: "Cirurgia Oral Menor",
    description: "Procedimentos cirúrgicos odontológicos indicados individualmente.",
    image: "/images/tratamento-cirurgias.jpg",
    imageAlt: "Instrumental cirúrgico odontológico preparado com rigor de biossegurança",
    whatsappMessage:
      "Olá, Dra. Maria Eduarda! Gostaria de saber mais sobre Cirurgia Oral Menor e agendar uma avaliação.",
  },
  {
    id: "reabilitacao",
    title: "Reabilitação",
    description: "Restauração da função, estética e harmonia do sorriso.",
    image: "/images/tratamento-restauracoes.jpg",
    imageAlt: "Atendimento clínico focado em precisão restauradora",
    whatsappMessage:
      "Olá, Dra. Maria Eduarda! Gostaria de saber mais sobre Reabilitação e agendar uma avaliação.",
  },
  {
    id: "saude-bucal",
    title: "Saúde bucal",
    description: "Prevenção, acompanhamento e manutenção da saúde oral.",
    image: "/images/tratamento-prevencao.jpg",
    imageAlt: "Instrumentos odontológicos esterilizados para limpeza e prevenção bucal",
    whatsappMessage:
      "Olá, Dra. Maria Eduarda! Gostaria de saber mais sobre cuidados com a saúde bucal e agendar uma avaliação.",
  },
  {
    id: "estetica",
    title: "Estética",
    description: "Cuidados estéticos planejados com naturalidade e saúde.",
    image: "/images/tratamento-gengiva.jpg",
    imageAlt: "Sorriso natural e equilibrado em ambiente acolhedor",
    whatsappMessage:
      "Olá, Dra. Maria Eduarda! Gostaria de saber mais sobre Estética e saúde gengival e agendar uma avaliação.",
  },
];

export const EXPERIENCE_PILLARS = [
  {
    number: "01",
    title: "Atendimento humanizado",
    description:
      "Acolhimento tranquilo desde o primeiro contato, respeitando o seu ritmo e as suas particularidades.",
  },
  {
    number: "02",
    title: "Avaliação individualizada",
    description:
      "Cada caso é analisado com critério técnico e atenção exclusiva às necessidades reais da sua saúde bucal.",
  },
  {
    number: "03",
    title: "Explicações claras sobre os procedimentos",
    description:
      "Comunicação transparente para que você compreenda cada etapa e tome decisões com segurança.",
  },
  {
    number: "04",
    title: "Respeito ao conforto e às necessidades do paciente",
    description:
      "Cuidado minucioso em cada detalhe do consultório para proporcionar uma consulta serena e confortável.",
  },
];

export const FIRST_VISIT_STEPS = [
  {
    step: "01",
    title: "Escuta e acolhimento",
    description: "Entendimento das dúvidas, expectativas e necessidades.",
  },
  {
    step: "02",
    title: "Avaliação clínica",
    description: "Análise cuidadosa da saúde bucal.",
  },
  {
    step: "03",
    title: "Planejamento",
    description: "Orientações e discussão das possibilidades de tratamento.",
  },
];
