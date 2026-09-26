"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/galeria";
import { ChevronIcon, CloseIcon } from "./icons";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Galeria de fotos: faixa horizontal que rola com setas, arraste do mouse ou toque, e amplia
 * a foto ao clicar. O ampliador também atende qualquer botão com data-lightbox="<índice>"
 * na página (as fotos da seção "Nossa Empresa").
 */
export function Gallery({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const step = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>(".galeria__item");
    const w = item ? item.offsetWidth + 18 : 300;
    el.scrollBy({ left: dir * w * (window.innerWidth > 820 ? 2 : 1), behavior: "smooth" });
  };

  // contador "03 / 23" acompanha a rolagem
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const item = el.querySelector<HTMLElement>(".galeria__item");
      if (!item) return;
      setCurrent(Math.min(photos.length, Math.round(el.scrollLeft / (item.offsetWidth + 18)) + 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [photos.length]);

  // arrastar com o mouse (no toque, a rolagem nativa já resolve)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let down = false;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        el.classList.add("is-arrastando");
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (moved) {
        el.classList.remove("is-arrastando");
        const item = el.querySelector<HTMLElement>(".galeria__item");
        const w = item ? item.offsetWidth + 18 : 300;
        el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" });
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const show = useCallback((i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  }, []);

  // botões data-lightbox fora da galeria (mosaico "Nossa Empresa")
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-lightbox]");
      if (!btn) return;
      const i = Number(btn.dataset.lightbox);
      if (Number.isInteger(i)) show(i);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [show]);

  const move = useCallback((dir: number) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, move, close]);

  return (
    <>
      <div className="galeria__lado">
        <h2 id="galeria-titulo">
          Galeria
          <br />
          de fotos
        </h2>
        <div className="galeria__setas">
          <button type="button" className="seta" onClick={() => step(-1)} aria-label="Fotos anteriores">
            <ChevronIcon width={20} height={20} className="rotate-180" />
          </button>
          <button type="button" className="seta" onClick={() => step(1)} aria-label="Próximas fotos">
            <ChevronIcon width={20} height={20} />
          </button>
        </div>
        <p className="galeria__conta" aria-live="polite">
          {pad(current)} / {pad(photos.length)}
        </p>
      </div>
      <div ref={track} className="galeria__trilho" tabIndex={0} aria-label="Fotos dos projetos. Role para os lados." data-lenis-prevent-wheel="">
        {photos.map((p, i) => (
          <button key={p.src} type="button" className="galeria__item" onClick={() => show(i)} aria-label={`Ampliar foto: ${p.alt}`}>
            <Image src={p.src} alt="" fill sizes="(min-width: 820px) 320px, 68vw" draggable={false} />
          </button>
        ))}
      </div>

      {open !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={(e) => e.target === e.currentTarget && close()}>
          <button ref={closeBtn} type="button" className="lightbox__btn lightbox__fechar" onClick={close} aria-label="Fechar">
            <CloseIcon width={24} height={24} />
          </button>
          <button type="button" className="lightbox__btn lightbox__nav" onClick={() => move(-1)} aria-label="Foto anterior">
            <ChevronIcon width={22} height={22} className="rotate-180" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={open} className="lightbox__img" src={photos[open].src} alt={photos[open].alt} />
          <button type="button" className="lightbox__btn lightbox__nav" onClick={() => move(1)} aria-label="Próxima foto">
            <ChevronIcon width={22} height={22} />
          </button>
          <p className="lightbox__conta">
            {pad(open + 1)} / {pad(photos.length)}
          </p>
        </div>
      ) : null}
    </>
  );
}
