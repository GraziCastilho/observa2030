import { Instagram } from "lucide-react";

const LOGOS = "https://nsmwgtepyzwokvsltkda.supabase.co/storage/v1/object/public/observa-imagens/logos";

type Parc = {
  nome: string;
  logo: string;
  texto?: string;
  site?: string;
  instagram: string;
};

const PARCERIAS: Parc[] = [
  {
    nome: "NuPIS — Núcleo de Pesquisa Impacto da Pós-Graduação na Sociedade",
    logo: `${LOGOS}/Logo_NuPIS.png`,
    site: "https://nupis.com.br/",
    instagram: "https://www.instagram.com/nupis_2023/",
  },
  {
    nome: "REGIES — Rede Gaúcha de Instituições para Educação Sustentável",
    logo: `${LOGOS}/Logo_Regies.png`,
    instagram: "https://www.instagram.com/regies.redegaucha/",
  },
  {
    nome: "PGPD — Grupo de Pesquisa Políticas, Gestão Pública e Desenvolvimento Sustentável (UERGS/CNPq)",
    logo: `${LOGOS}/pgpd.jpg`,
    texto: "Grupo de Trabalho de Sustentabilidade Institucional da UERGS (GT Sustentabilidade)",
    site: "https://www.pgpd.com.br",
    instagram: "https://www.instagram.com/grupopgpd/",
  },
];

export default function Parcerias() {
  return (
    <section id="parcerias" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold tracking-tight text-foreground text-justify sm:text-4xl">Parcerias</h2>

        <div className="mt-10 space-y-16">
          {PARCERIAS.map((p) => (
            <article key={p.nome} className="flex flex-col items-center">
              <div className="flex w-full max-w-[420px] items-center justify-center rounded-2xl border bg-white p-8 shadow-sm">
                <img src={p.logo} alt={p.nome} loading="lazy" className="w-full max-w-full object-contain" />
              </div>

              {p.texto && (
                <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-muted-foreground">{p.texto}</p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {p.site && (
                  <a
                    href={p.site}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Saiba mais →
                  </a>
                )}
                <a
                  href={p.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
