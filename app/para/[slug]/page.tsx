import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Pagina, { Bloco, Seta } from "../../components/Pagina";
import Prancha from "../../components/Prancha";
import FolhaLink from "../../components/FolhaLink";
import { NICHOS, nicho } from "../../../config/nichos";
import { projeto, servico, chamadaPacote } from "../../../config/paginas";
import { SITE_URL, WHATSAPP_URL } from "../../../config/contato";

// Página por nicho: a mesma oferta do pacote de landing page, escrita para quem busca "site para <profissão>".
export const dynamicParams = false;
export const generateStaticParams = () => NICHOS.map((n) => ({ slug: n.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = nicho((await params).slug);
  if (!n) return {};
  const url = `/para/${n.slug}`;
  return {
    title: n.seoTitulo,
    description: n.descricao,
    alternates: { canonical: url },
    openGraph: { title: n.seoTitulo, description: n.descricao, url, images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }] },
  };
}

export default async function NichoPage({ params }: Props) {
  const n = nicho((await params).slug);
  if (!n) notFound();
  const s = servico("landing-page")!;
  const p = projeto(s.projeto)!;
  const folha = `N.${NICHOS.indexOf(n) + 1}`;
  const jsonLd = {
    "@type": "Service", name: n.seoTitulo, description: n.descricao, url: `${SITE_URL}/para/${n.slug}`,
    serviceType: s.nome, audience: { "@type": "Audience", audienceType: n.nome },
    areaServed: { "@type": "Country", name: "Brasil" }, inLanguage: "pt-BR", provider: { "@id": `${SITE_URL}/#renato` },
    ...(s.pacote && {
      offers: { "@type": "Offer", priceCurrency: "BRL", priceSpecification: { "@type": "PriceSpecification", minPrice: s.pacote.preco, priceCurrency: "BRL" } },
    }),
  };
  return (
    <Pagina
      folha={`Folha ${folha}`} atual={`/para/${n.slug}`} demo={n.demo ? undefined : p.slug}
      trilha={[{ nome: "Para quem", href: `/servicos/${s.slug}` }, { nome: n.nome }]} jsonLd={jsonLd}
      carimbo={{ folha, titulo: n.nome }}
      cabecalho={<>
        <span className="mono">Folha {folha} / {n.nome}</span>
        <h1>{n.titulo}</h1>
        <p className="pg-lead">{n.intro}</p>
      </>}
      lateral={<>
        <section aria-labelledby="exemplo-t">
          <h2 id="exemplo-t" className="mono pg-lado-t">Um exemplo para testar</h2>
          {/* Nicho com demo própria: link simples (sem a prancha nem o voo da folha, que são da demo da clínica). */}
          {n.demo ? <>
            <p><strong>{n.demo.titulo}.</strong> {n.exemplo}</p>
            <div className="pg-ligado">
              <a className="btn btn-primary" href={`/demos/${n.demo.slug}`}>Abrir demonstração <Seta /></a>
            </div>
          </> : <>
            <Prancha p={p} sizes="(min-width: 1024px) 30vw, 100vw" />
            <p>{n.exemplo}</p>
            <div className="pg-ligado">
              <FolhaLink className="link p-link" href={p.href}>Abrir demonstração <Seta /></FolhaLink>
            </div>
          </>}
        </section>
        {chamadaPacote(s.slug) && <p><strong>{chamadaPacote(s.slug)}</strong></p>}
        <div className="pg-acoes">
          <a className="btn btn-primary" href="#contato">Pedir orçamento</a>
          <a className="btn btn-secondary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp<span className="sr-only"> (abre em nova aba)</span></a>
        </div>
      </>}
    >
      <Bloco n={`${folha}-A`} id="problema-t" titulo="O que costuma acontecer hoje">
        <ul className="pg-lista">{n.problema.map((t) => <li key={t}>{t}</li>)}</ul>
      </Bloco>

      <Bloco n={`${folha}-B`} id="pagina-t" titulo="O que a sua página mostra">
        <ul className="pg-lista">{n.pagina.map((t) => <li key={t}>{t}</li>)}</ul>
      </Bloco>

      {s.pacote && (
        <Bloco n={`${folha}-C`} id="pacote-t" titulo="Preço e prazo">
          <p><strong>{chamadaPacote(s.slug)}</strong> Pagamento: {s.pacote.pagamento}.</p>
          <ul className="pg-lista">{s.pacote.inclui.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="pg-ligado">
            <a className="link p-link" href={`/servicos/${s.slug}#pacote-t`}>Ver o pacote completo <Seta /></a>
          </div>
        </Bloco>
      )}
    </Pagina>
  );
}
