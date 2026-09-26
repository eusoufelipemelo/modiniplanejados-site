import "server-only";
import { absoluteUrl } from "@/lib/env";
import type { PostSummary } from "@/lib/outbox";
import { siteConfig } from "@/site.config";

/** llms.txt de reserva (quando o CMS não responde), montado com o site.config.ts. */
export function fallbackLlms(posts: PostSummary[], full: boolean): string {
  const c = siteConfig.contact;
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.tagline} Marcenaria familiar fundada em ${siteConfig.about.foundingYear}, iniciada por pai e filho e hoje conduzida por um casal de sócios.`,
    "",
    "## Contato",
    "",
    `- WhatsApp e telefone: ${c.phone} (https://wa.me/${c.whatsapp})`,
    `- Endereço: ${c.addressLine}`,
    `- Região atendida: ${c.areaServed}`,
    `- CNPJ: ${siteConfig.cnpj} (${siteConfig.legalName})`,
    ...siteConfig.social.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Páginas",
    "",
    `- [Início](${absoluteUrl("/")}): serviços, sobre a marcenaria, fotos dos projetos, números e orçamento`,
    `- [Blog](${absoluteUrl("/blog")}): ${siteConfig.blog.description}`,
    "",
    "## Ambientes planejados",
    "",
    ...siteConfig.rooms.map((r) => `- ${r.service}: ${r.description}`),
    "",
    "## Serviços",
    "",
    ...siteConfig.services.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Números",
    "",
    ...siteConfig.numbers.map((n) => `- ${n.value} ${n.label.toLowerCase()}`),
    "",
    "## Perguntas frequentes",
    "",
    ...siteConfig.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  if (full) {
    lines.push("## Sobre a Modini", "", ...siteConfig.about.paragraphs.flatMap((p) => [p.replace(/\*\*/g, ""), ""]));
    lines.push("## Depoimento", "", `"${siteConfig.testimonial.quote}" (${siteConfig.testimonial.author})`, "");
  }
  if (posts.length) {
    lines.push("", "## Artigos", "");
    for (const p of posts) {
      const summary = (full ? (p.answerSummary ?? p.excerpt) : p.excerpt).replace(/\s+/g, " ").trim();
      lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)})${summary ? `: ${summary}` : ""}`);
    }
  }
  return `${lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim()}\n`;
}
