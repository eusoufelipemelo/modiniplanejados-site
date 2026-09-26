import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHeader title="Esta página não existe ou mudou de endereço" intro="Confira o endereço digitado ou siga por um dos caminhos abaixo." crumbs={[{ name: "Início", path: "/" }]}>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-cream">
          Ir para o início
        </Link>
        <Link href="/blog" className="btn btn-outline-cream">
          Ver o blog
        </Link>
      </div>
    </PageHeader>
  );
}
