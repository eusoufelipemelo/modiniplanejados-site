/**
 * Fotos da galeria do site anterior (23, na mesma ordem), em /public/img/galeria.
 * As seções "Nossa Empresa" e "Últimos Projetos" usam recortes destas mesmas fotos.
 */
export type Photo = { src: string; alt: string };

const alts = [
  "Cozinha planejada com ilha ripada em madeira e bancada clara",
  "Gabinete amadeirado com canto arredondado",
  "Cliente abrindo armário aéreo com portas de vidro na cozinha",
  "Aparador baixo amadeirado sob parede de tijolinho branco",
  "Gabinete de banheiro amadeirado com espelheira",
  "Detalhe do puxador cava em móvel amadeirado",
  "Gabinete de banheiro amadeirado com cuba branca",
  "Guarda-roupa de portas cinza do chão ao teto",
  "Mão abrindo porta com puxador embutido",
  "Armários brancos com prateleira em madeira",
  "Escrivaninha com iluminação embutida sob armário aéreo",
  "Painel ripado de cabeceira com criado-mudo suspenso",
  "Escrivaninha com nicho verde e painel amadeirado iluminado",
  "Armários claros com nichos e iluminação embutida",
  "Painel verde com recorte ondulado e luz de fundo",
  "Cliente abrindo guarda-roupa de portas brancas",
  "Porta de armário branco sendo aberta",
  "Guarda-roupa branco com painel verde ondulado",
  "Estante com nichos verdes e madeira",
  "Cozinha verde com gaveteiros e puxador perfil",
  "Torre quente com forno embutido e nichos iluminados",
  "Cozinha com armários verdes, painel amadeirado e coifa",
  "Detalhe de gaveteiro branco com bancada de pedra",
];

export const gallery: Photo[] = alts.map((alt, i) => ({ src: `/img/galeria/galeria-${String(i + 1).padStart(2, "0")}.webp`, alt }));

/** "Nossa Empresa": seis fotos (recortes quadrados) e a foto da galeria que cada uma abre ao ampliar. */
export const companyPhotos = [
  { src: "/img/empresa-1.webp", galleryIndex: 21 },
  { src: "/img/empresa-2.webp", galleryIndex: 1 },
  { src: "/img/empresa-3.webp", galleryIndex: 6 },
  { src: "/img/empresa-4.webp", galleryIndex: 13 },
  { src: "/img/empresa-5.webp", galleryIndex: 12 },
  { src: "/img/empresa-6.webp", galleryIndex: 4 },
].map((p) => ({ ...p, alt: alts[p.galleryIndex] }));
