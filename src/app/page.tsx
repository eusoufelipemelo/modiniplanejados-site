import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { CtaBlock } from "@/components/CtaBlock";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { companyPhotos, gallery } from "@/content/galeria";
import { absoluteUrl } from "@/lib/env";
import { organizationId } from "@/lib/jsonld";
import { getPosts } from "@/lib/outbox";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, WA_LINK } from "@/site.config";

// Os últimos artigos do blog aparecem aqui; o webhook do CMS limpa o cache na hora.
export const revalidate = 300;

export const metadata: Metadata = {
  ...pageMetadata({ title: "Móveis planejados em Louveira (SP)", description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name} | Móveis planejados sob medida em Louveira (SP)` },
};

/** "**texto**" vira <strong>, como os destaques do "Sobre Nós" do site anterior. */
function withBold(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Dots() {
  return (
    <span className="pontos" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

export default async function HomePage() {
  const { posts } = await getPosts({ page: 1, perPage: 3 });

  return (
    <>
      {/* Topo */}
      <section className="hero" id="inicio" aria-labelledby="titulo-inicio">
        <div className="hero__bg" aria-hidden>
          <Image src="/img/hero.webp" alt="" fill priority sizes="100vw" className="hero-media" />
        </div>
        <div className="hero__content">
          <p className="hero__eyebrow" data-hero="1">
            Marcenaria desde 2017
          </p>
          <h1 className="hero__title" id="titulo-inicio">
            <span className="mask">
              <span data-hero="2">Móveis</span>
            </span>{" "}
            <span className="mask">
              <span data-hero="3">planejados</span>
            </span>
          </h1>
          <span className="hero__rule" data-hero="4" aria-hidden />
          <p className="hero__sub" data-hero="5">
            Móveis sob medida com estilo.
            <br />
            Cada detalhe feito para caber no seu espaço ideal.
          </p>
          <a className="btn btn-cream btn-lg" data-hero="6" href={WA_LINK} target="_blank" rel="noopener">
            Solicitar um Orçamento
          </a>
        </div>
        <a className="hero__scroll" href="#servicos" aria-label="Rolar para a próxima seção">
          <span />
        </a>
      </section>

      {/* Serviços */}
      <section className="servicos" id="servicos" aria-labelledby="titulo-servicos">
        <div className="wrap">
          <header className="cabeca" data-reveal="fade">
            <p className="cabeca__pre">Marcenaria Desde 2017</p>
            <h2 id="titulo-servicos">Apaixonados por Marcenaria</h2>
            <p className="cabeca__txt">Desde 2017, transformamos madeira em ambientes únicos e cheios de personalidade.</p>
            <Dots />
          </header>
          <ul className="servicos__grid">
            {siteConfig.services.map((s, i) => (
              <li key={s.title} className="servico" data-reveal="fade" style={delay((i % 3) * 90)}>
                <span className="servico__icone">
                  <Image src={s.icon} alt="" width={42} height={42} unoptimized />
                  {s.badge ? <span className="selo">{s.badge}</span> : null}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sobre Nós */}
      <section className="sobre" id="sobre" aria-labelledby="titulo-sobre">
        <div className="wrap sobre__grid">
          <figure className="sobre__foto">
            <span className="sobre__moldura" aria-hidden />
            <div className="sobre__img" data-reveal="wipe">
              <Image src="/img/sobre-cozinha.webp" alt="Cozinha planejada pela Modini com armários verdes, painel amadeirado e coifa" fill sizes="(min-width: 860px) 42vw, 90vw" />
            </div>
            <figcaption className="sobre__selo">
              <span>
                Marcenaria
                <br />
                desde
              </span>
              <strong>{siteConfig.about.foundingYear}</strong>
            </figcaption>
          </figure>
          <div className="sobre__texto" data-reveal="fade">
            <h2 className="sobre__titulo" id="titulo-sobre">
              Sobre <b>Nós</b>
            </h2>
            <Dots />
            {siteConfig.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{withBold(p)}</p>
            ))}
            <a className="btn btn-cream" href={WA_LINK} target="_blank" rel="noopener">
              Solicitar um Orçamento
            </a>
          </div>
        </div>
      </section>

      {/* Nossa Empresa */}
      <section className="empresa" id="empresa" aria-labelledby="titulo-empresa">
        <div className="wrap">
          <header className="cabeca" data-reveal="fade">
            <p className="cabeca__pre">Melhores fotos</p>
            <h2 id="titulo-empresa">Nossa Empresa</h2>
            <p className="cabeca__txt">
              Tradição e excelência no design de móveis planejados.
              <br />
              Mais de 08 anos criando com propósito.
            </p>
            <Dots />
          </header>
          <div className="mosaico">
            {companyPhotos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className="mosaico__item"
                data-reveal="wipe"
                data-lightbox={p.galleryIndex}
                style={delay(i * 80)}
                aria-label={`Ampliar foto: ${p.alt}`}
              >
                <Image src={p.src} alt="" fill sizes={i === 0 ? "(min-width: 760px) 66vw, 100vw" : "(min-width: 760px) 33vw, 50vw"} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="galeria" id="galeria" aria-labelledby="galeria-titulo">
        <Gallery photos={gallery} />
      </section>

      {/* Números */}
      <section className="numeros" aria-label="A Modini em números">
        <div className="fundo-parallax" data-parallax aria-hidden>
          <Image src="/img/marceneiro-serra.webp" alt="" fill sizes="100vw" />
        </div>
        <div className="wrap numeros__grid">
          {siteConfig.numbers.map((n) => (
            <div key={n.label} className="numero">
              <strong>
                <CountUp value={String(n.value)} />
              </strong>
              <span>{n.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Últimos Projetos */}
      <section className="projetos" id="projetos" aria-labelledby="titulo-projetos">
        <div className="wrap">
          <header className="cabeca" data-reveal="fade">
            <p className="cabeca__pre">Veja os nossos</p>
            <h2 id="titulo-projetos">Últimos Projetos</h2>
            <p className="cabeca__txt">Detalhes que encantam. Projetos feitos sob medida para inspirar e transformar espaços.</p>
            <Dots />
          </header>
          <div className="projetos__grid">
            {siteConfig.rooms.map((r, i) => (
              <article key={r.title} className="projeto" data-reveal="fade" style={delay(i * 120)}>
                <div className="projeto__foto">
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width: 900px) 33vw, 440px" />
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                <a className="btn btn-cream btn-sm" href={WA_LINK} target="_blank" rel="noopener" aria-label={`Saiba mais sobre ${r.service.toLowerCase()}`}>
                  Saiba mais
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa de orçamento */}
      <CtaBlock />

      {/* Depoimento */}
      <section className="depoimento" id="depoimentos" aria-label="Depoimento de cliente">
        <figure className="wrap depoimento__inner" data-reveal="fade">
          <Image className="depoimento__foto" src={siteConfig.testimonial.image} alt="" width={104} height={104} />
          <blockquote>
            <p>“{siteConfig.testimonial.quote}”</p>
          </blockquote>
          <figcaption>{siteConfig.testimonial.author}</figcaption>
        </figure>
      </section>

      {/* Blog (conectado ao OutBox CMS) */}
      {posts.length ? (
        <section className="home-blog" aria-labelledby="titulo-blog">
          <div className="wrap">
            <div className="home-blog__topo" data-reveal="fade">
              <div>
                <p className="cabeca__pre">Do nosso blog</p>
                <h2 id="titulo-blog" className="mt-2.5">
                  Dicas para planejar seus móveis
                </h2>
              </div>
              <Link href="/blog" className="btn btn-secondary">
                Ver todos os artigos
              </Link>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Perguntas frequentes */}
      <section className="faq" aria-labelledby="titulo-faq">
        <div className="wrap faq__grid">
          <div data-reveal="fade">
            <h2 id="titulo-faq">Perguntas frequentes</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted">Não achou o que procurava? Fale com a gente pelo WhatsApp.</p>
            <a className="btn btn-navy mt-7" href={WA_LINK} target="_blank" rel="noopener">
              Solicitar um Orçamento
            </a>
          </div>
          <div data-reveal="fade" style={delay(120)}>
            <Faq />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Ambientes planejados pela ${siteConfig.name}`,
          itemListElement: siteConfig.rooms.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: r.service,
              description: r.description,
              image: absoluteUrl(r.image),
              provider: { "@id": organizationId() },
              areaServed: siteConfig.contact.areaServed,
            },
          })),
        }}
      />
    </>
  );
}
