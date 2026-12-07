import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = pageMetadata({
  title: "Política de Privacidade",
  description: "Como a Modini Planejados trata os dados pessoais de quem visita o site e pede um orçamento, de acordo com a LGPD.",
  path: "/politica-de-privacidade",
});

export default function PrivacyPage() {
  const c = siteConfig.contact;
  return (
    <LegalPage title="Política de Privacidade" path="/politica-de-privacidade" intro="Como são tratados os dados de quem visita o site e pede um orçamento à Modini Planejados.">
      <h2>1. Quem é a controladora</h2>
      <p>
        Este site é da {siteConfig.legalName} ({siteConfig.name}), CNPJ {siteConfig.cnpj}, com endereço na {c.addressLine}. Para os fins da Lei
        Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, a LGPD), ela é a controladora dos dados pessoais tratados a partir deste site.
      </p>
      <p>Para qualquer assunto de privacidade, o canal de atendimento ao titular é o WhatsApp {c.whatsappDisplay}.</p>

      <h2>2. Quais dados são tratados</h2>
      <h3>Dados que você envia pelo WhatsApp</h3>
      <p>
        O site não tem formulário. Os botões de orçamento abrem uma conversa no WhatsApp com uma mensagem pronta, e a mensagem só chega à Modini se
        você decidir enviá-la. Na conversa, são tratados os dados que você compartilhar, como nome, telefone, endereço da obra, medidas, fotos e
        plantas do ambiente.
      </p>
      <h3>Dados de navegação</h3>
      <p>
        O servidor de hospedagem registra dados técnicos de acesso, como endereço IP, data e hora, página visitada e tipo de navegador, para manter o
        site funcionando e seguro. Nos artigos do blog, a plataforma de conteúdo (OutBox CMS) conta as leituras usando dados técnicos da conexão,
        apenas para evitar contagem repetida, sem identificar você pelo nome. A mesma plataforma conta, de forma agregada, de onde as visitas chegam (por exemplo, uma busca no Google) e quantos cliques há nos botões de contato, como WhatsApp, telefone e rota. Esses números não guardam o seu IP nem identificam você.
      </p>
      <p>
        O site não usa cookies de publicidade nem ferramentas de rastreamento de terceiros. Veja os detalhes na{" "}
        <Link href="/politica-de-cookies">Política de Cookies</Link>.
      </p>

      <h2>3. Para que os dados são usados</h2>
      <ul>
        <li>Responder ao seu contato, preparar o orçamento e o projeto dos móveis;</li>
        <li>Combinar medição, entrega e montagem;</li>
        <li>Manter o site funcionando, seguro e com estatísticas agregadas de leitura do blog, de origem das visitas e de cliques de contato;</li>
        <li>Cumprir obrigações legais, fiscais e contratuais.</li>
      </ul>

      <h2>4. Bases legais</h2>
      <p>
        Os dados são tratados com base no consentimento (ao enviar a mensagem), na execução de contrato ou de procedimentos preliminares a pedido do
        titular, no cumprimento de obrigação legal ou regulatória e no legítimo interesse de manter o site seguro (art. 7º da LGPD).
      </p>

      <h2>5. Com quem os dados são compartilhados</h2>
      <p>Dados pessoais não são vendidos. Eles podem passar por fornecedores que ajudam a operar o site e o atendimento:</p>
      <ul>
        <li>WhatsApp (Meta), por onde a conversa acontece, conforme a política de privacidade do próprio aplicativo;</li>
        <li>Empresa de hospedagem do site e Outbox Group, que desenvolve e mantém o site e a plataforma do blog;</li>
        <li>Google Maps, apenas se você tocar no link do endereço;</li>
        <li>Contabilidade e autoridades públicas, quando houver obrigação legal ou ordem judicial.</li>
      </ul>

      <h2>6. Por quanto tempo os dados são guardados</h2>
      <p>
        As conversas de orçamento são mantidas pelo tempo necessário ao atendimento e à garantia dos móveis. Documentos fiscais seguem os prazos da
        legislação. Registros técnicos de acesso ao site são mantidos por seis meses, como prevê o Marco Civil da Internet.
      </p>

      <h2>7. Seus direitos</h2>
      <p>
        Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamento, revogação do
        consentimento e eliminação dos dados, entre outros direitos do art. 18 da LGPD. Veja como exercer cada um na página{" "}
        <Link href="/lgpd">LGPD: seus direitos</Link>.
      </p>

      <h2>8. Segurança</h2>
      <p>O site usa conexão criptografada (HTTPS) e não armazena dados pessoais de visitantes. As informações recebidas no atendimento têm acesso restrito a quem precisa delas.</p>

      <h2>9. Alterações</h2>
      <p>Esta política pode ser atualizada. A data da última versão aparece no início da página.</p>
    </LegalPage>
  );
}
