import { Montserrat } from "next/font/google";

/**
 * IDENTIDADE DO CLIENTE: Modini Planejados, marcenaria de móveis planejados em Louveira/SP.
 *
 * Fonte dos textos: o site anterior (GreatPages, www.modiniplanejados.com.br), salvo em
 * "05 - Referência/site-atual". Textos, números, links dos botões, cores e fonte são os mesmos
 * do site anterior; o que ele não informava (e-mail, horário) fica vazio e some da tela.
 */

// Montserrat em tudo, como no site anterior. Os argumentos precisam ser literais (regra do next/font).
export const brandFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
  style: ["normal", "italic"],
});

export type NavLink = { label: string; href: string };
export type Service = { title: string; description: string; icon: string; badge?: string };
export type Room = { title: string; service: string; description: string; image: string; alt: string };

/** Link do WhatsApp usado em todos os botões do site anterior (abre o WhatsApp com a mensagem pronta). */
export const WA_LINK = "https://wa.link/tbzgm2";

export const siteConfig = {
  name: "Modini Planejados",
  legalName: "Modini Móveis Planejados Ltda",
  cnpj: "38.440.297/0001-89",
  tagline: "Móveis sob medida com estilo.",
  /** Descrição padrão das páginas (150–160 caracteres). */
  description:
    "Marcenaria de móveis planejados em Louveira (SP) desde 2017. Cozinhas, quartos e salas sob medida, com projeto, cortes e montagem da própria Modini.",
  /** Domínio de produção, com www e sem barra no fim. A variável SITE_URL tem prioridade. */
  url: "https://www.modiniplanejados.com.br",
  locale: "pt_BR",
  language: "pt-BR",

  /** Logo original (letra dourada). O SVG do site anterior trazia uma textura de 1,5 MB; aqui o dourado é um gradiente. */
  logo: { src: "/img/logo-modini.svg", width: 242, height: 128 },
  /** Imagem de compartilhamento do site anterior. */
  ogImage: "/og.jpg",

  schemaType: "HomeAndConstructionBusiness",

  /** Menu do site anterior, na mesma ordem, mais o Blog. */
  nav: [
    { label: "Serviços", href: "/#servicos" },
    { label: "Orçamentos", href: "/#inicio" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Galeria", href: "/#galeria" },
    { label: "Blog", href: "/blog" },
  ] satisfies NavLink[],

  contact: {
    /** Destino do wa.link do site anterior. */
    whatsapp: "5511989022751",
    whatsappMessage: "Olá, vim através do site e gostaria de um orçamento",
    whatsappDisplay: "11-98902-2751",
    phone: "11-98902-2751",
    phoneHref: "+5511989022751",
    email: "",
    address: {
      street: "Estrada Ester Martini Steck, 234",
      neighborhood: "Capivari",
      city: "Louveira",
      state: "SP",
      postalCode: "",
      country: "BR",
    },
    /** Texto do endereço como estava no rodapé do site anterior. */
    addressLine: "Estrada Ester Martini Steck número 234 - Capivari - Louveira SP",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Estrada+Ester+Martini+Steck+234+Capivari+Louveira+SP",
    hours: "",
    openingHoursSpec: [] as string[],
    areaServed: "Louveira e região",
  },

  social: [{ label: "Instagram", href: "https://www.instagram.com/modini.planejados/" }] satisfies NavLink[],

  /** Os seis blocos da seção "Apaixonados por Marcenaria", com os ícones do site anterior. */
  services: [
    { title: "Design", description: "Combinamos técnica e arte para criar móveis únicos e funcionais.", icon: "/img/icones/icone-2.svg" },
    { title: "Montagem", description: "Montamos com rapidez, cuidado e precisão para garantir sua satisfação total.", icon: "/img/icones/icone-3.svg", badge: "Novo" },
    { title: "Cortes", description: "Cada corte é pensado para encaixar perfeitamente no seu projeto.", icon: "/img/icones/icone-1.svg" },
    { title: "Criatividade", description: "Seu sonho de ambiente planejado começa com a nossa marcenaria.", icon: "/img/icones/icone-5.svg" },
    { title: "Madeira Natural", description: "Madeiras nobres e talento para um resultado que impressiona.", icon: "/img/icones/icone-4.svg" },
    { title: "Precisão", description: "Projetos personalizados que aliam precisão e criatividade.", icon: "/img/icones/icone-6.svg" },
  ] satisfies Service[],

  /** "Últimos Projetos" do site anterior. */
  rooms: [
    { title: "Cozinhas", service: "Cozinhas planejadas", description: "Funcionalidade com charme. Cozinhas planejadas para otimizar espaço com elegância.", image: "/img/projeto-cozinha.webp", alt: "Cozinha planejada com ilha ripada em madeira e bancada clara" },
    { title: "Quartos", service: "Quartos planejados", description: "Seu refúgio do dia a dia. Quartos que unem conforto, beleza e aproveitamento total.", image: "/img/projeto-quarto.webp", alt: "Quarto com armários brancos e prateleira em madeira sob iluminação embutida" },
    { title: "Salas", service: "Salas planejadas", description: "Ambientes acolhedores e modernos. Planejamento ideal para receber e relaxar com estilo.", image: "/img/projeto-sala.webp", alt: "Estante de nichos em madeira e verde para sala" },
  ] satisfies Room[],

  /** Números do site anterior (contador animado). */
  numbers: [
    { value: 264, label: "Projetos" },
    { value: 12, label: "Funcionários" },
    { value: 134, label: "Ferramentas" },
    { value: 37, label: "MDF's" },
  ],

  about: {
    headline: "Uma marcenaria familiar desde 2017",
    /** Parágrafos do "Sobre Nós" do site anterior; ** marca os trechos em negrito. */
    paragraphs: [
      "Há 8 anos, a **Marcenaria Modini Planejados** nasceu de um sonho familiar, iniciado por pai e filho, unidos pela paixão pela marcenaria e pelo desejo de transformar espaços com qualidade e dedicação.",
      "Com o passar dos anos, **crescemos**, **evoluímos** e hoje, seguimos escrevendo essa história como sócios e casal, mantendo o mesmo compromisso: **oferecer móveis planejados que unem funcionalidade, design e excelência.**",
      "Cada projeto que entregamos carrega não apenas técnica e precisão, mas também o **carinho e a atenção aos detalhes** que fazem toda a diferença. Nosso objetivo é tornar realidade os sonhos dos nossos clientes, criando ambientes que refletem estilo, conforto e personalidade.",
      "Seja bem-vindo à **Marcenaria Modini Planejados** – onde cada móvel conta uma história, e cada detalhe é pensado para você.",
    ],
    foundingYear: 2017,
  },

  testimonial: {
    quote: "A Modini fez tudo como sonhei. Atendimento excelente e acabamento impecável!",
    author: "José Augusto - Web Designer",
    image: "/img/depoimento-jose.webp",
  },

  blog: {
    title: "Blog",
    description: "Dicas da Modini Planejados sobre móveis sob medida: como planejar cozinhas, quartos e salas, escolher materiais e aproveitar cada espaço.",
    perPage: 12,
  },

  /** Chamada no fim dos artigos (mesmo texto da faixa de orçamento do site anterior). */
  cta: {
    title: "Entre em contato com a gente e solicite um Orçamento",
    text: "Conte qual ambiente você quer planejar. A conversa segue pelo WhatsApp.",
    button: "Solicitar um orçamento",
  },

  /** Perguntas frequentes (FAQPage no JSON-LD e llms.txt). Só fatos que estavam no site anterior. */
  faq: [
    {
      q: "Onde fica a Modini Planejados?",
      a: "A Modini Planejados fica na Estrada Ester Martini Steck, número 234, no bairro Capivari, em Louveira (SP). O atendimento e os orçamentos são feitos pelo WhatsApp 11-98902-2751.",
    },
    {
      q: "Há quanto tempo a Modini trabalha com marcenaria?",
      a: "Desde 2017. A Marcenaria Modini Planejados nasceu de um sonho familiar, iniciado por pai e filho, e hoje é conduzida por um casal de sócios.",
    },
    {
      q: "Quais ambientes a Modini planeja?",
      a: "Cozinhas, quartos e salas sob medida. Na galeria de fotos também aparecem gabinetes de banheiro, guarda-roupas e escrivaninhas feitos pela marcenaria.",
    },
    {
      q: "A Modini faz o projeto, os cortes e a montagem?",
      a: "Sim. O trabalho vai do design do móvel aos cortes pensados para encaixar no seu espaço e à montagem, feita com cuidado e precisão pela equipe da Modini.",
    },
    {
      q: "Como pedir um orçamento?",
      a: "Pelo botão Solicitar um Orçamento, que abre uma conversa no WhatsApp 11-98902-2751 com a mensagem pronta. Conte qual ambiente você quer planejar.",
    },
  ],

  /**
   * CORES do site anterior (CSS do GreatPages):
   * azul-marinho #10223F, azul-noite #0B1726, dourado #D59D4A, creme #FDEFAA, névoa #F0F3F5, nogueira #7D654E.
   * Contraste: #10223F sobre #FFFFFF = 15,6:1; #10223F sobre #D59D4A = 6,9:1; #10223F sobre #FDEFAA = 14,1:1;
   * #FFFFFF sobre #10223F = 15,6:1; #7D654E sobre #FFFFFF = 5,6:1.
   */
  theme: {
    brand: "#10223F",
    brandContrast: "#FFFFFF",
    brandSoft: "#F0F3F5",
    ink: "#10223F",
    muted: "#4A5870",
    surface: "#FFFFFF",
    surfaceAlt: "#F0F3F5",
    line: "#DCE2E8",
    radius: "14px",
    gold: "#D59D4A",
    goldDeep: "#B07C2E",
    goldText: "#7D654E",
    cream: "#FDEFAA",
    steel: "#A3BAC6",
    navy: "#10223F",
    navyDeep: "#0B1726",
  },
};

export type SiteConfig = typeof siteConfig;
