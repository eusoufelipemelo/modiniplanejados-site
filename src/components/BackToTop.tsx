"use client";

import { useEffect, useState } from "react";
import { ChevronIcon } from "./icons";

/** Seta de voltar ao topo (existia no rodapé do site anterior); aparece depois da primeira tela. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`subir ${show ? "is-visivel" : ""}`}
      aria-label="Voltar ao topo"
      tabIndex={show ? 0 : -1}
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
    >
      <ChevronIcon width={20} height={20} className="-rotate-90" />
    </button>
  );
}
