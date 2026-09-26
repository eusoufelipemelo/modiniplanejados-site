"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import type { NavLink } from "@/site.config";
import { Logo } from "./Logo";

/** Artigo do blog: fundo branco no topo, então a barra já nasce sólida e fica no fluxo da página. */
function hasSolidTop(pathname: string) {
  return /^\/blog\/[^/]+/.test(pathname);
}

/** Leva até uma seção da Home com a rolagem suave (Lenis) quando já estamos nela. */
function scrollToHash(e: MouseEvent<HTMLAnchorElement>, href: string, pathname: string, done?: () => void) {
  const [path, hash] = href.split("#");
  if (!hash || (path || "/") !== pathname) return;
  const target = document.getElementById(hash);
  if (!target) return;
  e.preventDefault();
  const go = () => {
    if (window.__lenis) window.__lenis.scrollTo(target, { offset: hash === "inicio" ? 0 : -70 });
    else target.scrollIntoView({ behavior: "smooth" });
  };
  history.replaceState(null, "", `#${hash}`);
  if (!done) return go();
  // menu do celular: fecha primeiro; a rolagem só volta a funcionar depois que o Lenis é religado
  done();
  setTimeout(go, 80);
}

/**
 * Cabeçalho do site anterior (logo, Serviços, Orçamentos, Projetos, Galeria e o botão Contato),
 * agora transparente sobre o topo escuro e sólido ao rolar. No celular, menu em tela cheia.
 */
export function SiteNav({ links, contactHref }: { links: NavLink[]; contactHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]);

  const solidRoute = hasSolidTop(pathname);
  const solid = solidRoute || scrolled || open;
  const isCurrent = (href: string) => (href.startsWith("/blog") && pathname.startsWith("/blog") ? "page" : undefined);

  const item = (l: NavLink, mobile = false) =>
    l.href.includes("#") ? (
      <a href={l.href} onClick={(e) => scrollToHash(e, l.href, pathname, mobile ? () => setOpen(false) : undefined)}>
        {l.label}
      </a>
    ) : (
      <Link href={l.href} aria-current={isCurrent(l.href)}>
        {l.label}
      </Link>
    );

  return (
    <>
      <header className={`topo ${solid ? "is-solido" : ""}`} style={solidRoute ? { position: "sticky" } : undefined}>
        <div className="topo__inner">
          <Logo className="topo__logo" />
          <nav aria-label="Principal" className="topo__nav">
            {links.map((l) => (
              <span key={l.href}>{item(l)}</span>
            ))}
          </nav>
          <a className="btn btn-cream topo__cta" href={contactHref} target="_blank" rel="noopener">
            Contato
          </a>
          <button
            type="button"
            className="topo__menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Fora do <header> de propósito: o backdrop-filter da barra criaria um bloco de contenção
          e este menu, que é "fixed", ficaria com a altura do cabeçalho. */}
      <nav id="menu-mobile" aria-label="Principal (celular)" className="menu-mobile" hidden={!open} data-lenis-prevent>
        <ul>
          {links.map((l, i) => (
            <li key={l.href} style={{ animationDelay: `${i * 50}ms` }}>
              {item(l, true)}
            </li>
          ))}
        </ul>
        <a className="btn btn-cream btn-lg" href={contactHref} target="_blank" rel="noopener">
          Contato
        </a>
      </nav>
    </>
  );
}
