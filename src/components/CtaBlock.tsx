import Image from "next/image";
import { siteConfig, WA_LINK } from "@/site.config";

/** Faixa de orçamento do site anterior (creme sobre a foto do marceneiro desenhando o projeto). */
export function CtaBlock({ sub = false }: { sub?: boolean }) {
  return (
    <section className="chamada" aria-label="Solicitar orçamento">
      <div className="fundo-parallax" data-parallax aria-hidden>
        <Image src="/img/marceneiro-projeto.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="wrap chamada__inner" data-reveal="fade">
        <div>
          <p className="chamada__texto">
            Entre em contato com a gente e<br />
            solicite um <strong>Orçamento</strong>
          </p>
          {sub ? <p className="chamada__sub">{siteConfig.cta.text}</p> : null}
        </div>
        <a className="btn btn-navy btn-lg" href={WA_LINK} target="_blank" rel="noopener">
          {siteConfig.cta.button}
        </a>
      </div>
    </section>
  );
}
