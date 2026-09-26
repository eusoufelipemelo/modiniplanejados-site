import type { ReactNode } from "react";

/** Coluna do site (1180px, com recuo lateral por fora). */
export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`mx-auto w-full box-content px-5 sm:px-8 lg:px-10 ${narrow ? "max-w-3xl" : "max-w-[1180px]"} ${className}`}>{children}</div>;
}
