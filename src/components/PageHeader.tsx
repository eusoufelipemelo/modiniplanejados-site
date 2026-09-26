import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Topo das páginas internas: faixa azul-marinho com a foto da marcenaria ao fundo, como o topo da Home. */
export function PageHeader({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <header className="topo-pagina">
      <div className="topo-pagina__bg" aria-hidden>
        <Image src="/img/marceneiro-serra.webp" alt="" fill priority sizes="100vw" className="hero-media" />
      </div>
      <div className="wrap relative">
        <Breadcrumbs items={crumbs} light />
        <h1>{title}</h1>
        {intro ? <p className="topo-pagina__intro">{intro}</p> : null}
        {children}
      </div>
    </header>
  );
}
