import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = pageMetadata({
  title: "Termos de Uso",
  description: "Condições de uso do site da Modini Planejados: conteúdo informativo, orçamentos, fotos e marca, links externos e legislação aplicável.",
  path: "/termos-de-uso",
});

export default function TermsPage() {
  return (
    <LegalPage title="Termos de Uso" path="/termos-de-uso" intro="As condições para usar o site da Modini Planejados. Ao navegar por aqui, você concorda com estes termos.">
      <h2>1. Sobre o site</h2>
      <p>
        Este site apresenta o trabalho da {siteConfig.name}, marcenaria de móveis planejados em Louveira (SP), com fotos de projetos e artigos
        informativos. O uso é gratuito e não exige cadastro.
      </p>

      <h2>2. Orçamentos</h2>
      <p>
        Os botões de orçamento apenas abrem uma conversa no WhatsApp. Enviar a mensagem não cria obrigação para nenhuma das partes. Valores, prazos e
        condições valem somente depois de apresentados e aceitos no atendimento.
      </p>

      <h2>3. Fotos, marca e propriedade intelectual</h2>
      <p>
        As fotos mostram projetos da Modini Planejados. A marca, o logotipo, os textos e o desenho do site são protegidos por lei e não podem ser
        copiados, reproduzidos ou usados comercialmente sem autorização por escrito. Você pode compartilhar links para as páginas.
      </p>

      <h2>4. Conteúdo do blog</h2>
      <p>
        Os artigos têm caráter informativo. Cada ambiente tem medidas e necessidades próprias, e só o projeto feito para o seu espaço define materiais,
        ferragens e soluções.
      </p>

      <h2>5. Uso adequado</h2>
      <p>
        Não é permitido usar o site para fins ilícitos, tentar acessar áreas restritas, interferir no funcionamento dos servidores ou coletar
        conteúdo de forma automatizada para uso comercial.
      </p>

      <h2>6. Links externos</h2>
      <p>O site tem links para WhatsApp, Instagram e Google Maps. Esses serviços têm termos e políticas próprios, e o site não responde pelo conteúdo deles.</p>

      <h2>7. Disponibilidade</h2>
      <p>O site é mantido no ar e com informações atualizadas, mas podem ocorrer interrupções para manutenção ou por falhas técnicas. O conteúdo pode ser alterado a qualquer momento.</p>

      <h2>8. Privacidade</h2>
      <p>
        O tratamento de dados pessoais segue a <Link href="/politica-de-privacidade">Política de Privacidade</Link> e a{" "}
        <Link href="/politica-de-cookies">Política de Cookies</Link>.
      </p>

      <h2>9. Legislação e foro</h2>
      <p>
        Estes termos seguem a legislação brasileira. Fica eleito o foro da comarca da sede da Modini, em Louveira (SP), para resolver eventuais
        questões, ressalvados os direitos do consumidor previstos em lei.
      </p>
    </LegalPage>
  );
}
