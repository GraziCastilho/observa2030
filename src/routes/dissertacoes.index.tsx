import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookMarked, Target, Layers, Users, Globe2, TrendingUp, Scale, Handshake } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { ODS_17 } from "@/components/RodaODS";
import PanoramaChart, { type Serie, type Grupo } from "@/components/PanoramaChart";
import {
  HEADLINE,
  PROGRAMAS,
  ODS_DIRETAS,
  ODS_POR_PROGRAMA,
  INCIDENCIAS_PROGRAMA,
  CINCO_PS,
  CINCO_PS_PROGRAMA,
  CINCO_PS_TOTAL,
} from "@/data/dissertacoesPanorama";

const TITLE = "Dissertações da Uergs — Panorama Geral | Observa 2030";
const DESC =
  "Panorama da aderência das dissertações dos cinco Programas de Pós-Graduação da Uergs aos Objetivos de Desenvolvimento Sustentável (ODS).";

export const Route = createFileRoute("/dissertacoes/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PanoramaPage,
});

// ───────────────────────── helpers ─────────────────────────
const pct1 = (v: number) =>
  `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
const pct2 = (v: number) =>
  `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
const num = (v: number) => v.toLocaleString("pt-BR");
const odsCor = (n: number) => ODS_17.find((o) => o.n === n)?.cor ?? "#64748b";
const odsNome = (n: number) => ODS_17.find((o) => o.n === n)?.nome ?? `ODS ${n}`;

// Cores de série
const C_DIRETA = "#19486A";
const C_INDIRETA = "#FD6925";

// Ícone representativo de cada um dos 5 Ps da Sustentabilidade
const PS_ICON: Record<string, LucideIcon> = {
  Pessoas: Users,
  Planeta: Globe2,
  Prosperidade: TrendingUp,
  Paz: Scale,
  Parcerias: Handshake,
};

const TICKS_100 = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const TICKS_60 = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6];

function PanoramaPage() {
  // ── dados dos gráficos ──
  // Gráfico 1 — Perfil dos PPGs em relação aos 17 ODS (% por ODS, por programa)
  const seriesProg: Serie[] = PROGRAMAS.map((p) => ({ label: p.sigla, cor: p.cor }));
  const gPerfil: Grupo[] = ODS_DIRETAS.map((o) => ({
    label: `ODS ${o.n}`,
    valores: PROGRAMAS.map((p, i) => (ODS_POR_PROGRAMA[o.n]?.[i] ?? 0) / p.total),
  }));

  // Gráfico 2 — Aderência direta × indireta por programa
  const gDirIndir: Grupo[] = PROGRAMAS.map((p) => ({
    label: p.sigla,
    valores: [p.diretasPct, p.indiretasPct],
  }));

  // Gráfico 3 — Distribuição institucional entre os 17 ODS (% sobre 254)
  const gOds17: Grupo[] = ODS_DIRETAS.map((o) => ({
    label: `ODS ${o.n}`,
    valores: [o.incidencias / HEADLINE.totalDissertacoes],
    cores: [odsCor(o.n)],
  }));

  // Gráfico 4 — 5 Ps por programa
  const seriesPs: Serie[] = CINCO_PS.map((p) => ({ label: p.nome, cor: p.cor }));
  const gPs: Grupo[] = PROGRAMAS.map((p) => {
    const r = CINCO_PS_PROGRAMA[p.sigla]!;
    return {
      label: p.sigla,
      valores: [r.pessoas[1], r.planeta[1], r.prosperidade[1], r.paz[1], r.parcerias[1]],
    };
  });


  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* ═══════════ TÍTULO ═══════════ */}
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          Dissertações da Uergs • Panorama Geral
        </span>
        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground text-justify sm:text-4xl">
          Panorama Geral: Análise da Aderência das Dissertações aos Objetivos de Desenvolvimento Sustentável
        </h1>

        {/* Parágrafos de abertura (texto do documento) */}
        <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-justify text-muted-foreground">
          <p>
            Com o objetivo de compreender as relações entre a produção científica dos Programas de Pós-Graduação da
            Universidade Estadual do Rio Grande do Sul (Uergs) e os Objetivos de Desenvolvimento Sustentável (ODS), o
            Projeto Observa 2030 realizou um levantamento e uma análise das dissertações desenvolvidas nos cinco
            programas de pós-graduação da Universidade.
          </p>
          <p>
            O levantamento compreendeu 254 dissertações, submetidas a uma avaliação qualitativa manual, fundamentada na
            análise dos conteúdos das pesquisas e na identificação de suas relações com os objetivos e as metas da
            Agenda 2030.
          </p>
          <p>
            Essa abordagem permitiu identificar relações diretas e indiretas entre as temáticas investigadas nas
            dissertações e os ODS, possibilitando compreender a contribuição potencial da produção científica da
            Universidade para o desenvolvimento sustentável.
          </p>
          <p>
            Nesta seção, são apresentados gráficos, tabelas e indicadores que permitem visualizar a distribuição das
            dissertações entre os programas, identificar os ODS mais recorrentes e examinar as principais relações
            temáticas entre as pesquisas desenvolvidas e a Agenda 2030.
          </p>
          <p>
            Ressalta-se que os indicadores apresentados representam relações de aderência temática e científica das
            pesquisas aos ODS, não constituindo, necessariamente, evidências de impactos sociais, ambientais ou
            econômicos efetivamente produzidos.
          </p>
        </div>

        {/* Indicadores-resumo (números do documento) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <IndicadorCard cor="#19486A" icon={<BookMarked className="h-6 w-6" style={{ color: "#19486A" }} />} valor={num(HEADLINE.totalDissertacoes)}
            texto={<>dissertações analisadas em {HEADLINE.programas} Programas de Pós-Graduação</>} />
          <IndicadorCard cor="#4C9F38" icon={<Target className="h-6 w-6" style={{ color: "#4C9F38" }} />} valor={num(HEADLINE.diretaN)}
            texto={<>({pct2(HEADLINE.diretaPct)}) com aderência <strong>direta</strong> a pelo menos um ODS</>} />
          <IndicadorCard cor="#FD6925" icon={<Layers className="h-6 w-6" style={{ color: "#FD6925" }} />} valor={num(HEADLINE.indiretaN)}
            texto={<>({pct2(HEADLINE.indiretaPct)}) com aderência <strong>indireta</strong> a pelo menos um ODS</>} />
        </div>

        {/* ═══════════ 1. DISTRIBUIÇÃO POR PROGRAMA ═══════════ */}
        <SecTitle>Distribuição das dissertações por Programa de Pós-Graduação</SecTitle>

        {/* Tabela e textos na largura cheia da página (alinhados à borda de referência) */}
        <div className="mt-4">
        <p className="text-[1.0625rem] text-justify leading-relaxed text-muted-foreground">
          A tabela a seguir apresenta a distribuição das dissertações analisadas entre os cinco Programas de
          Pós-Graduação da Uergs, destacando a quantidade e o percentual de trabalhos com relações diretas e indiretas
          aos Objetivos de Desenvolvimento Sustentável (ODS), conforme a avaliação qualitativa manual.
        </p>

        {/* Tabela 01 — Panorama por programa */}
        <Quadro
          titulo="Panorama geral por programa — classificação manual"
          nota="Percentuais relativos ao total de dissertações do PPG. Direta e indireta não são categorias mutuamente exclusivas."
        >
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-3 text-left">Programa</th>
                <th className="px-3 py-3 text-center">Dissertações</th>
                <th className="px-3 py-3 text-center">Diretas (n)</th>
                <th className="px-3 py-3 text-center">Diretas (%)</th>
                <th className="px-3 py-3 text-center">Indiretas (n)</th>
                <th className="px-3 py-3 text-center">Indiretas (%)</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMAS.map((p, ri) => (
                <tr key={p.slug} className={`border-b ${ri % 2 ? "bg-muted/20" : ""}`}>
                  <th className="px-4 py-2.5 text-left font-extrabold" style={{ color: p.cor }}>{p.sigla}</th>
                  <td className="px-3 py-2.5 text-center tabular-nums text-foreground">{p.total}</td>
                  <td className="px-3 py-2.5 text-center tabular-nums text-foreground">{p.diretasN}</td>
                  <td className="px-3 py-2.5 text-center tabular-nums font-semibold text-foreground">{pct2(p.diretasPct)}</td>
                  <td className="px-3 py-2.5 text-center tabular-nums text-foreground">{p.indiretasN}</td>
                  <td className="px-3 py-2.5 text-center tabular-nums font-semibold text-foreground">{pct2(p.indiretasPct)}</td>
                </tr>
              ))}
              <tr className="bg-foreground text-background">
                <th className="px-4 py-3 text-left font-extrabold">TOTAL</th>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{HEADLINE.totalDissertacoes}</td>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{HEADLINE.diretaN}</td>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{pct2(HEADLINE.diretaPct)}</td>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{HEADLINE.indiretaN}</td>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{pct2(HEADLINE.indiretaPct)}</td>
              </tr>
            </tbody>
          </table>
          <p className="border-t bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            Nota: ODS 18, 19 e 20 são preservados na base original, mas não integram os 17 objetivos oficiais
            contabilizados nos indicadores.
          </p>
        </Quadro>

        <p className="mt-4 text-[1.0625rem] text-justify leading-relaxed text-muted-foreground">
          Das 254 dissertações analisadas, 237 (93,31%) apresentaram pelo menos uma relação direta com os ODS, enquanto
          140 (55,12%) demonstraram relações indiretas. O PPGED concentrou o maior número de dissertações (88), seguido
          pelo PPGAS (73). Os maiores percentuais de aderência direta foram observados no PPGED e no PPGSTEM (100% em
          ambos), evidenciando a ampla presença de temáticas relacionadas à Agenda 2030 na produção científica analisada.
        </p>
        </div>
        {/* fim do bloco de largura reduzida */}

        {/* Gráfico 1 — Perfil dos PPGs */}
        <div className="mt-8">
          <PanoramaChart
            titulo="Perfil dos PPGs da Uergs em relação aos 17 ODS"
            series={seriesProg}
            grupos={gPerfil}
            ticks={TICKS_100}
            altura={300}
            minWidth={1040}
            casasDecimais={1}
          />
        </div>

        <P>
          O gráfico acima evidencia diferentes perfis de aderência entre os programas. O PPGED e o PPGSTEM apresentam
          forte concentração no ODS 4 (Educação de Qualidade), enquanto o PPGSCBIO se destaca no ODS 15 (Vida
          Terrestre). O PPGCTA apresenta maior representatividade nos ODS 12 (Consumo e Produção Responsáveis) e 3
          (Saúde e Bem-Estar), enquanto o PPGAS demonstra uma distribuição mais diversificada entre os objetivos,
          especialmente aqueles relacionados às dimensões ambientais.
        </P>

        {/* ═══════════ 2. ADERÊNCIA AOS 17 ODS ═══════════ */}
        <SecTitle>Aderência das dissertações aos Objetivos de Desenvolvimento Sustentável</SecTitle>
        <P>
          A tabela a seguir detalha a quantidade e o percentual de dissertações que apresentam relações diretas com cada
          um dos 17 ODS, permitindo identificar os objetivos mais recorrentes e comparar os perfis de produção
          científica dos cinco programas.
        </P>

        {/* Tabela 02 — 17 ODS × 5 programas */}
        <Quadro
          titulo="Aderência direta aos 17 ODS — avaliação manual"
          nota="Frequência de dissertações (uma vez por ODS) e percentual sobre o total do PPG. A soma dos percentuais pode ultrapassar 100%."
        >
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="sticky left-0 z-10 bg-muted/40 px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  ODS
                </th>
                {PROGRAMAS.map((p) => (
                  <th key={p.slug} className="px-3 py-3 text-center text-xs font-extrabold" style={{ color: p.cor }}>
                    {p.sigla}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ODS_DIRETAS.map((o, ri) => {
                const linha = ODS_POR_PROGRAMA[o.n] ?? [];
                return (
                  <tr key={o.n} className={`border-b ${ri % 2 ? "bg-muted/20" : ""}`}>
                    <th className={`sticky left-0 z-10 px-4 py-2.5 text-left font-medium text-foreground ${ri % 2 ? "bg-[#f6f7f9] dark:bg-muted/20" : "bg-card"}`}>
                      <span className="inline-flex items-center gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded text-[10px] font-bold text-white" style={{ background: odsCor(o.n) }}>
                          {o.n}
                        </span>
                        <span className="hidden text-xs text-muted-foreground sm:inline">{odsNome(o.n)}</span>
                        <span className="text-xs sm:hidden">ODS {o.n}</span>
                      </span>
                    </th>
                    {PROGRAMAS.map((p, ci) => {
                      const n = linha[ci] ?? 0;
                      return (
                        <td key={p.slug} className="px-3 py-2.5 text-center tabular-nums">
                          {n > 0 ? (
                            <span>
                              <span className="font-semibold text-foreground">{n}</span>{" "}
                              <span className="text-xs text-muted-foreground">({pct2(n / p.total)})</span>
                            </span>
                          ) : (
                            <span className="text-muted-foreground/40">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
              {/* Total de incidências */}
              <tr className="bg-foreground text-background">
                <th className="sticky left-0 z-10 bg-foreground px-4 py-3 text-left text-xs font-extrabold uppercase">
                  Total de incidências
                </th>
                {INCIDENCIAS_PROGRAMA.map((t, i) => (
                  <td key={i} className="px-3 py-3 text-center tabular-nums font-bold">
                    {t.n} <span className="font-normal opacity-80">({pct2(t.pct)})</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Quadro>

        <P>
          Observa-se a predominância do ODS 4 no PPGED (98,86%) e no PPGSTEM (100%), refletindo a centralidade das
          temáticas educacionais. No PPGCTA, destaca-se o ODS 12 (34,29%), enquanto no PPGSCBIO predomina o ODS 15
          (52,94%). O PPGAS apresenta relações diretas com um conjunto mais amplo de ODS, especialmente o ODS 15
          (30,14%) e o ODS 12 (19,18%). Esses resultados demonstram a diversidade temática dos programas e suas
          diferentes conexões com as metas da Agenda 2030.
        </P>

        {/* Gráfico 2 — Direta × Indireta por programa */}
        <div className="mt-8">
          <PanoramaChart
            titulo="Aderência direta e indireta das dissertações aos ODS por PPG da Uergs"
            series={[{ label: "Direta", cor: C_DIRETA }, { label: "Indireta", cor: C_INDIRETA }]}
            grupos={gDirIndir}
            ticks={TICKS_100}
            altura={300}
            casasDecimais={1}
          />
        </div>

        <P>
          A comparação apresentada no gráfico acima evidencia que, embora todos os programas apresentem percentuais
          expressivos de aderência, existem diferenças entre as relações diretas e indiretas. O PPGED e o PPGSTEM
          alcançaram 100% de aderência direta, enquanto o PPGSCBIO (94,12%) e o PPGAS (90,41%) apresentaram os maiores
          percentuais de relações indiretas. Esses resultados indicam que, além das contribuições diretamente
          relacionadas aos ODS, as dissertações apresentam possibilidades adicionais de aplicação em diferentes
          dimensões do desenvolvimento sustentável.
        </P>

        {/* ═══════════ 3. DISTRIBUIÇÃO ENTRE OS 17 ODS ═══════════ */}
        <SecTitle>Distribuição das dissertações entre os 17 ODS</SecTitle>
        <P>
          O gráfico a seguir apresenta a distribuição percentual das dissertações com aderência direta a cada um dos 17
          ODS, considerando o conjunto dos cinco Programas de Pós-Graduação da Uergs.
        </P>

        {/* Gráfico 3 — 17 ODS institucional */}
        <div className="mt-8">
          <PanoramaChart
            titulo="Aderência direta das dissertações da Uergs aos 17 ODS"
            series={[{ label: "% das dissertações", cor: "#19486A" }]}
            grupos={gOds17}
            ticks={TICKS_60}
            altura={300}
            minWidth={760}
            legenda={false}
            casasDecimais={2}
          />
        </div>

        <P>
          O ODS 4 (Educação de Qualidade) apresentou a maior frequência de relações diretas, estando associado a 138
          dissertações (54,33% do total), seguido pelos ODS 15 (Vida Terrestre), com 31 trabalhos (12,20%), e 12
          (Consumo e Produção Responsáveis), com 26 (10,24%). Essa distribuição evidencia a expressiva presença de
          pesquisas relacionadas à educação, à conservação da biodiversidade e à sustentabilidade dos sistemas
          produtivos. Por outro lado, os ODS 1 (Erradicação da Pobreza) e 7 (Energia Limpa e Acessível) não
          apresentaram relações diretas identificadas na base analisada.
        </P>

        {/* ═══════════ 4. CINCO PS ═══════════ */}
        <SecTitle>Distribuição das dissertações segundo os 5 Ps da Sustentabilidade</SecTitle>
        <P>
          A tabela a seguir apresenta a distribuição das dissertações com aderência direta aos cinco eixos da Agenda
          2030: Pessoas, Planeta, Prosperidade, Paz e Parcerias, permitindo compreender como a produção científica da
          Uergs se relaciona com as principais dimensões do desenvolvimento sustentável.
        </P>

        {/* Tabela 03 — 5 Ps por programa */}
        <Quadro
          titulo="Aderência direta aos 5 Ps da Sustentabilidade | Uergs"
          nota="Base: avaliação manual. Cada dissertação é contada uma única vez por P. Percentuais não são mutuamente excludentes."
        >
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Programa</th>
                <th className="px-3 py-3 text-center text-xs font-bold text-muted-foreground">Total</th>
                {CINCO_PS.map((p) => (
                  <th key={p.nome} className="px-3 py-3 text-center text-xs font-bold" style={{ color: p.cor }}>{p.nome}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROGRAMAS.map((p, ri) => {
                const r = CINCO_PS_PROGRAMA[p.sigla]!;
                const cols = [r.pessoas, r.planeta, r.prosperidade, r.paz, r.parcerias];
                return (
                  <tr key={p.slug} className={`border-b ${ri % 2 ? "bg-muted/20" : ""}`}>
                    <th className="px-4 py-2.5 text-left font-extrabold" style={{ color: p.cor }}>{p.sigla}</th>
                    <td className="px-3 py-2.5 text-center tabular-nums text-foreground">{p.total}</td>
                    {cols.map(([n, pc], ci) => (
                      <td key={ci} className="px-3 py-2.5 text-center tabular-nums">
                        {n > 0 ? (
                          <span><span className="font-semibold text-foreground">{n}</span>{" "}<span className="text-xs text-muted-foreground">({pct1(pc)})</span></span>
                        ) : (
                          <span className="text-muted-foreground/40">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr className="bg-foreground text-background">
                <th className="px-4 py-3 text-left font-extrabold uppercase">Total Uergs</th>
                <td className="px-3 py-3 text-center tabular-nums font-bold">{CINCO_PS_TOTAL.total}</td>
                {[CINCO_PS_TOTAL.pessoas, CINCO_PS_TOTAL.planeta, CINCO_PS_TOTAL.prosperidade, CINCO_PS_TOTAL.paz, CINCO_PS_TOTAL.parcerias].map(([n, pc], i) => (
                  <td key={i} className="px-3 py-3 text-center tabular-nums font-bold">{n} <span className="font-normal opacity-80">({pct1(pc)})</span></td>
                ))}
              </tr>
            </tbody>
          </table>
          <p className="border-t px-4 py-2.5 text-xs text-muted-foreground">
            Grupos: Pessoas = ODS 1–5 | Planeta = ODS 6, 12–15 | Prosperidade = ODS 7–11 | Paz = ODS 16 | Parcerias = ODS 17.
          </p>
        </Quadro>

        {/* Cards 5 Ps institucionais */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CINCO_PS.map((p) => {
            const Icone = PS_ICON[p.nome] ?? Target;
            return (
              <article key={p.nome} className="rounded-2xl border bg-card p-5 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full" style={{ background: `${p.cor}1a` }}>
                  <Icone className="h-7 w-7" style={{ color: p.cor }} aria-hidden />
                </div>
                <p className="mt-3 text-2xl font-extrabold" style={{ color: p.cor }}>{pct1(p.pct)}</p>
                <p className="mt-0.5 font-bold text-foreground">{p.nome}</p>
                <p className="text-xs text-muted-foreground">{p.n} dissertações</p>
                <p className="mt-1 text-[11px] font-medium text-muted-foreground">{p.desc}</p>
              </article>
            );
          })}
        </div>

        <P>
          A dimensão Pessoas apresentou a maior representatividade, com 164 dissertações (64,6%), seguida por Planeta,
          com 71 (28,0%), e Prosperidade, com 36 (14,2%). As dimensões Paz (2,0%) e Parcerias (0,4%) apresentaram
          frequências menores. Esses resultados demonstram a predominância de pesquisas relacionadas às necessidades
          humanas, à educação, à saúde e à sustentabilidade ambiental, ao mesmo tempo em que evidenciam a menor
          presença de relações diretas com temas associados à governança, à justiça e às parcerias institucionais.
        </P>

        {/* Gráfico 4 — 5 Ps por programa */}
        <div className="mt-8">
          <PanoramaChart
            titulo="Distribuição percentual das dissertações dos Programas de Pós-Graduação da Uergs com aderência direta aos 5 Ps da Sustentabilidade"
            series={seriesPs}
            grupos={gPs}
            ticks={TICKS_100}
            altura={300}
            minWidth={620}
            casasDecimais={1}
          />
        </div>

        <P>
          No gráfico acima, a distribuição entre os programas evidencia perfis distintos de aderência. A dimensão
          Pessoas predomina no PPGED e no PPGSTEM, alcançando 100% das dissertações de ambos os programas. Já a dimensão
          Planeta apresenta maior representatividade no PPGAS (65,8%) e no PPGSCBIO (64,7%). O PPGCTA demonstra uma
          distribuição mais equilibrada, com 34,3% de aderência tanto à dimensão Pessoas quanto à dimensão Planeta.
          Esses resultados refletem as especificidades das áreas de conhecimento e sua contribuição potencial para
          diferentes dimensões da sustentabilidade.
        </P>

        {/* ═══════════ METODOLOGIA ═══════════ */}
        <Metodologia />

        {/* Explorar programas */}
        <div className="mt-16 rounded-2xl border bg-muted/30 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">Explore as dissertações por programa</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Acesse a lista completa de dissertações de cada Programa de Pós-Graduação, com título, autoria, orientação,
            resumo e link para o Repositório Institucional.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMAS.map((p) => (
              <Link
                key={p.slug}
                to="/dissertacoes/$programa"
                params={{ programa: p.slug }}
                className="group flex items-center gap-3 rounded-xl border bg-card p-4 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
                style={{ borderLeftWidth: 4, borderLeftColor: p.cor }}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img src={p.logo} alt={`Logo ${p.sigla}`} loading="lazy" className="h-full w-full object-contain p-1"
                    onError={(e) => { (e.currentTarget.style.display = "none"); }} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold" style={{ color: p.cor }}>{p.sigla}</span>
                  <span className="block text-[11px] text-muted-foreground">{p.total} dissertações · {p.tipo}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" style={{ color: p.cor }} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

// ───────────────────────── componentes auxiliares ─────────────────────────
function SecTitle({ children }: { children: ReactNode }) {
  return <h2 className="mt-16 scroll-mt-20 text-2xl font-bold leading-snug text-foreground text-justify">{children}</h2>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[1.0625rem] leading-relaxed text-justify text-muted-foreground">{children}</p>;
}

function IndicadorCard({ cor, icon, valor, texto }: { cor: string; icon: ReactNode; valor: string; texto: ReactNode }) {
  return (
    <article className="rounded-2xl border bg-card p-7 shadow-sm" style={{ borderLeftWidth: 4, borderLeftColor: cor }}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${cor}1a` }}>{icon}</span>
      <p className="mt-5 text-4xl font-extrabold text-foreground">{valor}</p>
      <p className="mt-1 text-sm text-muted-foreground">{texto}</p>
    </article>
  );
}

function Quadro({ titulo, nota, children }: { titulo: string; nota?: string; children: ReactNode }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="bg-[#19486A] px-4 py-3">
        <h3 className="text-sm font-bold uppercase tracking-wide text-white">{titulo}</h3>
        {nota && <p className="mt-0.5 text-xs text-white/70">{nota}</p>}
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

// Fórmula em forma de fração: rótulo = (numerador / denominador) × 100
function Formula({ rotulo, num: numer, den, mult = "× 100", kappa = false }: { rotulo: string; num: string; den: string; mult?: string; kappa?: boolean }) {
  return (
    <div className="my-4 flex flex-wrap items-center justify-center gap-3 rounded-xl border bg-muted/30 px-5 py-4 text-sm">
      <span className="font-semibold text-foreground">{rotulo}</span>
      <span className="text-muted-foreground">=</span>
      <span className="inline-flex flex-col items-center text-center leading-tight text-foreground">
        <span className="px-2 pb-1">{numer}</span>
        <span className="w-full border-t border-foreground/60" />
        <span className="px-2 pt-1">{den}</span>
      </span>
      {!kappa && <span className="text-muted-foreground">{mult}</span>}
    </div>
  );
}

function Metodologia() {
  return (
    <section className="mt-16">
      <h2 className="scroll-mt-20 border-b pb-4 text-3xl font-bold tracking-tight text-foreground text-justify">Metodologia</h2>
      <p className="mt-6 font-semibold text-foreground">
        Metodologia de avaliação da aderência das dissertações da Uergs aos ODS
      </p>

      <MetTitle>1. Delineamento metodológico e base documental</MetTitle>
      <MetBody>
        <p>
          Para mapear as relações entre a produção científica dos Programas de Pós-Graduação (PPGs) da Universidade
          Estadual do Rio Grande do Sul (Uergs) e os Objetivos de Desenvolvimento Sustentável (ODS), adotou-se uma
          abordagem quali-quantitativa, fundamentada na avaliação qualitativa manual das dissertações e na posterior
          sistematização descritiva dos resultados. A análise considerou o conteúdo das pesquisas e sua correspondência
          com os objetivos e as metas da Agenda 2030.
        </p>
        <p>
          A base documental compreendeu 254 dissertações, distribuídas entre cinco PPGs da Universidade: PPGAS, PPGED,
          PPGCTA, PPGCSBIO e PPGSTEM. Cada dissertação constituiu uma unidade de análise, para a qual foram organizadas
          informações bibliográficas, título, resumo e palavras-chave, além de outros elementos do texto acadêmico,
          conforme a disponibilidade documental.
        </p>
      </MetBody>

      <MetTitle>2. Avaliação qualitativa manual da aderência aos ODS</MetTitle>
      <MetBody>
        <p>
          A avaliação individualizada das dissertações foi orientada pelos 17 ODS e por suas 169 metas oficiais,
          conforme estabelecido pela Agenda 2030 (ONU, 2015). As classificações foram atribuídas com base na
          interpretação científica do conteúdo de cada pesquisa e na identificação de correspondências fundamentadas
          com metas específicas dos ODS.
        </p>
        <p>Foram examinados, conforme a disponibilidade das informações, os seguintes elementos:</p>
      </MetBody>
      <MetList
        itens={[
          "Título, resumo e palavras-chave da dissertação;",
          "Problema de pesquisa e objetivos;",
          "Metodologia e procedimentos empregados;",
          "Resultados e principais conclusões;",
          "Possíveis aplicações científicas, tecnológicas, ambientais, econômicas e sociais;",
          "Correspondência entre os resultados da pesquisa e as metas oficiais da Agenda 2030.",
        ]}
      />
      <MetBody>
        <p>
          Quando necessário e disponível, consultou-se o texto integral das dissertações no Repositório Institucional
          da Uergs, a fim de aprofundar a interpretação dos resultados e conferir informações não suficientemente
          detalhadas nos resumos. Para os trabalhos de acesso restrito ou não disponíveis no repositório, a avaliação
          restringiu-se às informações documentais acessíveis, sem presumir resultados ou contribuições não
          demonstradas.
        </p>
      </MetBody>

      <MetSub>2.1 Critérios de classificação</MetSub>
      <MetBody>
        <p>
          A avaliação manual adotou três categorias de aderência, definidas de acordo com a natureza e a consistência
          das relações identificadas:
        </p>
        <p>
          a) Aderência direta. Foi atribuída quando se identificou uma relação clara e fundamentada entre o objeto
          central, os objetivos, a metodologia, os resultados ou as aplicações principais da dissertação e uma ou mais
          metas específicas dos ODS. Nessa categoria, a contribuição relacionada à meta constitui parte substantiva do
          trabalho investigado.
        </p>
        <p>
          b) Aderência indireta. Foi atribuída quando a dissertação apresentou contribuições secundárias,
          complementares ou potenciais para determinada meta dos ODS, desde que sustentadas por seus objetivos,
          procedimentos ou resultados. Essa categoria contempla pesquisas cujos conhecimentos podem subsidiar
          futuramente o desenvolvimento de tecnologias, políticas públicas, estratégias de prevenção, práticas
          sustentáveis ou outras aplicações relacionadas à Agenda 2030, ainda que tais aplicações não constituam o
          objetivo principal do estudo.
        </p>
        <p>
          A atribuição de aderência indireta exigiu fundamentação científica; a simples proximidade entre o tema da
          dissertação e um ODS não foi considerada evidência suficiente.
        </p>
        <p>
          c) Sem relação identificada. Foi utilizada quando não foram encontradas evidências suficientes para
          estabelecer associação direta ou indireta entre a dissertação e as metas examinadas. Essa classificação
          indica ausência de aderência identificada segundo os critérios adotados, sem implicar falta de relevância
          científica ou social da pesquisa.
        </p>
      </MetBody>

      <MetSub>2.2 Identificação das metas e revisão das classificações</MetSub>
      <MetBody>
        <p>
          As associações foram estabelecidas preferencialmente no nível das metas, e não apenas dos títulos gerais dos
          ODS. Para cada relação identificada, registrou-se o ODS e a meta correspondente, acompanhados de justificativa
          fundamentada no conteúdo da dissertação.
        </p>
        <p>
          Uma mesma dissertação pôde apresentar relações com diferentes ODS, inclusive aderência direta a determinados
          objetivos e indireta a outros. Foram diferenciados os resultados efetivamente demonstrados daqueles que
          expressavam possibilidades de aplicação futura, evitando equiparar potencial científico ou tecnológico a
          impactos concretamente comprovados.
        </p>
        <p>
          Como procedimento de verificação, os casos inicialmente classificados como sem relação identificada foram
          reavaliados, com aprofundamento da leitura dos trabalhos e reconsideração de eventuais associações indiretas
          sustentadas documentalmente.
        </p>
      </MetBody>

      <MetTitle>3. Utilização da inteligência artificial como ferramenta de apoio</MetTitle>
      <MetBody>
        <p>
          Ferramentas de inteligência artificial generativa, incluindo o ChatGPT (OpenAI), foram empregadas
          exclusivamente como apoio à avaliação qualitativa manual. Sua utilização envolveu a organização e a
          interpretação preliminar de informações textuais, a identificação de possíveis correspondências com os ODS, a
          localização de metas potencialmente relacionadas e o auxílio na elaboração de justificativas para as
          associações propostas.
        </p>
        <p>
          A IA também auxiliou na revisão de classificações consideradas inicialmente insuficientes, especialmente na
          investigação de possíveis contribuições indiretas não identificadas na primeira leitura.
        </p>
        <p>
          As sugestões geradas por essas ferramentas não foram tratadas como classificações definitivas nem como
          evidências científicas autônomas. Cada associação foi submetida à apreciação crítica, considerando a
          coerência com os objetivos, os métodos e os resultados da dissertação, bem como com o conteúdo das metas
          oficiais. Desse modo, a decisão de classificação permaneceu fundamentada na avaliação manual e no julgamento
          científico do conteúdo documental.
        </p>
      </MetBody>

      <MetTitle>4. Sistematização e tratamento quantitativo dos dados</MetTitle>
      <MetBody>
        <p>
          Concluída a avaliação qualitativa, os resultados foram organizados em planilhas eletrônicas individuais para
          cada PPG, reunindo as informações bibliográficas e os registros da classificação manual. Posteriormente, foi
          elaborada uma planilha consolidada, denominada “Panorama Geral”, destinada ao cálculo de indicadores
          quantitativos e à comparação dos resultados entre os programas.
        </p>
        <p>
          Para o panorama institucional, foram considerados exclusivamente os 17 ODS oficiais da ONU. As análises
          quantitativas basearam-se em frequências absolutas e relativas, respeitando a identificação individual de
          cada dissertação e a possibilidade de associação de um mesmo trabalho a mais de um ODS.
        </p>
      </MetBody>

      <MetSub>4.1 Percentual de dissertações com aderência direta e indireta</MetSub>
      <MetBody>
        <p>
          Para cada PPG, calculou-se o percentual de dissertações com pelo menos uma relação direta, por meio da
          seguinte expressão:
        </p>
      </MetBody>
      <Formula
        rotulo="Aderência direta (%)"
        num="Nº de dissertações com pelo menos uma relação direta"
        den="Nº total de dissertações do PPG"
      />
      <MetBody>
        <p>O mesmo procedimento foi aplicado às dissertações com pelo menos uma relação indireta:</p>
      </MetBody>
      <Formula
        rotulo="Aderência indireta (%)"
        num="Nº de dissertações com pelo menos uma relação indireta"
        den="Nº total de dissertações do PPG"
      />
      <MetBody>
        <p>
          O percentual de dissertações sem relação identificada foi calculado considerando os trabalhos sem qualquer
          associação direta ou indireta aos 17 ODS.
        </p>
        <p>
          Uma dissertação pôde integrar simultaneamente as categorias de aderência direta e indireta, quando associada
          a diferentes ODS. Portanto, esses percentuais não são mutuamente excludentes e sua soma pode ultrapassar
          100%. Nos resultados consolidados, o denominador corresponde ao total de 254 dissertações analisadas nos
          cinco PPGs.
        </p>
      </MetBody>

      <MetSub>4.2 Frequência de aderência direta a cada ODS</MetSub>
      <MetBody>
        <p>
          Para identificar os ODS com maior representatividade no conjunto de dissertações, calculou-se a frequência de
          trabalhos com aderência direta a cada um dos 17 objetivos. O percentual correspondente foi obtido pela
          expressão:
        </p>
      </MetBody>
      <Formula
        rotulo="Aderência direta ao ODS (%)"
        num="Nº de dissertações diretamente relacionadas ao ODS"
        den="Nº total de dissertações analisadas"
      />
      <MetBody>
        <p>
          Na análise por PPG, utilizou-se como denominador o total de dissertações do respectivo programa; no panorama
          institucional, o total de 254 dissertações. Cada trabalho foi contabilizado uma única vez em determinado ODS,
          ainda que apresentasse relações com mais de uma meta desse mesmo objetivo.
        </p>
        <p>
          Quando uma dissertação apresentou aderência direta a diferentes ODS, cada associação foi contabilizada no
          objetivo correspondente. Por essa razão, a soma das frequências ou dos percentuais dos 17 ODS pode superar o
          número total de dissertações ou 100%, respectivamente.
        </p>
      </MetBody>

      <MetSub>4.3 Comparação entre os Programas de Pós-Graduação</MetSub>
      <MetBody>
        <p>
          As frequências absolutas e relativas foram organizadas em matrizes comparativas que relacionaram os cinco
          PPGs aos 17 ODS. Essas informações subsidiaram a elaboração de tabelas e gráficos para identificar os
          objetivos mais recorrentes, as semelhanças e diferenças entre os perfis de aderência dos programas e as
          principais relações temáticas observadas na produção científica institucional.
        </p>
      </MetBody>

      <MetTitle>5. Rastreabilidade, atualização e reprodutibilidade</MetTitle>
      <MetBody>
        <p>
          Para assegurar a rastreabilidade dos resultados, as planilhas preservaram as informações bibliográficas e os
          registros de avaliação manual por dissertação, incluindo, os ODS, as metas associadas e as categorias de
          aderência.
        </p>
        <p>
          A disponibilização das classificações e das informações bibliográficas permite verificar as associações
          utilizadas na construção dos indicadores e reproduzir as frequências e os percentuais apresentados. As
          planilhas originais, contendo os dados brutos e os registros das avaliações realizadas, poderão ser
          disponibilizadas mediante solicitação aos autores. A reprodução da avaliação qualitativa requer acesso aos
          documentos analisados, aos critérios de classificação e às justificativas que fundamentaram as associações
          estabelecidas entre as dissertações e os ODS.
        </p>
      </MetBody>

      <MetTitle>6. Alcance e interpretação dos indicadores</MetTitle>
      <MetBody>
        <p>
          Os indicadores apresentados expressam relações de aderência temática, científica e potencial das dissertações
          aos ODS. Assim, não devem ser interpretados, isoladamente, como comprovação de impactos sociais, ambientais
          ou econômicos efetivamente produzidos pelas pesquisas, nem como demonstração de alterações nos indicadores
          oficiais de desenvolvimento sustentável.
        </p>
      </MetBody>

      <MetTitle>Referências</MetTitle>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
        <li>OPENAI. ChatGPT. Disponível em: <Ref href="https://chatgpt.com/" />. Acesso em: 22 out. 2026.</li>
        <li>ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). <em>Transformando nosso mundo: a Agenda 2030 para o Desenvolvimento Sustentável.</em> Nova York: ONU, 2015. Disponível em: <Ref href="https://sdgs.un.org/2030agenda" />. Acesso em: 22 out. 2026.</li>
      </ul>
    </section>
  );
}

function MetTitle({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 text-xl font-bold text-foreground">{children}</h3>;
}
function MetSub({ children }: { children: ReactNode }) {
  return <h4 className="mt-6 text-base font-semibold text-foreground">{children}</h4>;
}
function MetBody({ children }: { children: ReactNode }) {
  return <div className="mt-3 space-y-3 leading-relaxed text-justify text-muted-foreground">{children}</div>;
}
function MetList({ itens }: { itens: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {itens.map((t, i) => (
        <li key={i} className="flex gap-2.5 leading-relaxed text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
function Ref({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="break-all text-primary hover:underline">
      {href}
    </a>
  );
}