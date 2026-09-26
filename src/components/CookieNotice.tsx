"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "modini-aviso-cookies";

/** Aviso de cookies (o site anterior também tinha). Este site só guarda o necessário para funcionar. */
export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = setTimeout(() => setShow(true), 2200);
        return () => clearTimeout(t);
      }
    } catch {
      // armazenamento bloqueado: não insiste no aviso
    }
  }, []);

  if (!show) return null;

  function dismiss() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setShow(false);
  }

  return (
    <div
      role="region"
      aria-label="Aviso sobre cookies"
      className="fixed bottom-4 left-4 right-24 z-40 max-w-md animate-[rise-in_0.6s_ease_both] rounded-[14px] bg-white p-5 text-ink shadow-[0_20px_50px_-18px_rgb(11_23_38/0.45)] sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <p className="text-[0.9rem] leading-relaxed">
        Usamos só os cookies necessários para o site funcionar, sem publicidade nem rastreamento. Saiba mais na{" "}
        <Link href="/politica-de-cookies" className="link font-medium">
          Política de Cookies
        </Link>
        .
      </p>
      <button type="button" onClick={dismiss} className="btn btn-navy btn-sm mt-4">
        Ok, entendi
      </button>
    </div>
  );
}
