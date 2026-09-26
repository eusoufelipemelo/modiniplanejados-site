import Image from "next/image";
import Link from "next/link";
import { siteConfig, WA_LINK } from "@/site.config";
import { InstagramIcon } from "./icons";

const legal = [
  { label: "Política de Privacidade", href: "/politica-de-privacidade" },
  { label: "Política de Cookies", href: "/politica-de-cookies" },
  { label: "LGPD", href: "/lgpd" },
  { label: "Termos de Uso", href: "/termos-de-uso" },
];

/** Rodapé do site anterior: Nossa Empresa, Contato, botão de orçamento, redes, CNPJ e créditos. */
export function SiteFooter() {
  const c = siteConfig.contact;
  const insta = siteConfig.social.find((s) => s.label === "Instagram");
  return (
    <footer className="rodape">
      <div className="wrap rodape__grid">
        <Link href="/" aria-label={`${siteConfig.name}, página inicial`} className="inline-block rounded-sm">
          <Image className="rodape__logo" src={siteConfig.logo.src} alt="" width={140} height={74} unoptimized />
        </Link>
        <nav aria-label="Nossa Empresa">
          <h2>Nossa Empresa</h2>
          <ul className="rodape__nav">
            <li><Link href="/#servicos">Serviços</Link></li>
            <li><Link href="/#sobre">Sobre nós</Link></li>
            <li><Link href="/#projetos">Produtos</Link></li>
            <li><Link href="/#depoimentos">Depoimentos</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Contato</h2>
          <ul>
            <li>
              <a href={WA_LINK} target="_blank" rel="noopener">
                {c.phone}
              </a>
            </li>
            <li>
              <a href={c.mapsUrl} target="_blank" rel="noopener">
                <address>{c.addressLine}</address>
              </a>
            </li>
          </ul>
        </div>
        <div className="rodape__acoes">
          <a className="btn btn-cream" href={WA_LINK} target="_blank" rel="noopener">
            Solicitar um Orçamento
          </a>
          {insta ? (
            <a className="rodape__social" href={insta.href} target="_blank" rel="noopener me" aria-label="Instagram da Modini Planejados">
              <InstagramIcon width={26} height={26} />
            </a>
          ) : null}
        </div>
      </div>
      <div className="wrap rodape__base">
        <p>
          Copyright© {siteConfig.name} {new Date().getFullYear()} CNPJ: {siteConfig.cnpj} - Todos os direitos reservados
        </p>
        <nav aria-label="Documentos legais">
          <ul>
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          Desenvolvido por:{" "}
          <a href="https://www.outboxgroup.com.br" target="_blank" rel="noopener">
            <strong>Outbox Group</strong>
          </a>
        </p>
      </div>
    </footer>
  );
}
