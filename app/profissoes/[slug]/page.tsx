import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  ArrowLeft,
  Wrench,
  Sparkles,
  FileText,
  CalendarClock,
  GraduationCap,
  ExternalLink,
  Shuffle,
  ChevronRight,
  School,
} from 'lucide-react'
import { PROFISSOES } from '@/lib/guia'
import { profissoesParecidas, type MotivoParecida } from '@/lib/professions'
import {
  cursosDaProfissao,
  cursosAtualizadoEm,
  NIVEL_LABEL,
  REGIAO_LABEL,
  EMEC_URL,
} from '@/lib/cursos'
import { RIASEC_INFO, FORMACAO_LABELS } from '@/lib/types'
import { fmtBRL, fmtData, salarioEhCaged } from '@/lib/format'

// Página pública (sem exigir login — ver nota em lib/supabase/middleware.ts: o
// app não protege rotas por middleware, o gate de autenticação é só no
// componente app/page.tsx). Isso cumpre, para esta página, o que o RF02
// original pedia: guia de profissões com leitura pública.

type Params = Promise<{ slug: string }>

const MOTIVO_LABEL: Record<MotivoParecida, string> = {
  'area-e-perfil': 'Mesma área e perfil parecido',
  area: 'Mesma área',
  perfil: 'Perfil RIASEC parecido',
}

function getProfissao(slug: string) {
  return PROFISSOES.find((p) => p.slug === slug)
}

export async function generateStaticParams() {
  return PROFISSOES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const profissao = getProfissao(slug)
  if (!profissao) return { title: 'Profissão não encontrada - INOVA' }
  return {
    title: `${profissao.nome} - INOVA`,
    description: profissao.descricao,
  }
}

export default async function ProfissaoDetalhePage({ params }: { params: Params }) {
  const { slug } = await params
  const profissao = getProfissao(slug)
  if (!profissao) notFound()
  const parecidas = profissoesParecidas(profissao)
  const cursos = cursosDaProfissao(profissao)
  // Para profissões que não exigem curso técnico nem superior, os cursos
  // listados são os que ajudam, não uma exigência.
  const semExigencia =
    profissao.formacao_requerida === 'fundamental' || profissao.formacao_requerida === 'medio'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="p-4 border-b border-border">
        <Link
          href="/?section=carreiras&tab=profissoes"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao guia de profissões</span>
        </Link>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full p-6 space-y-6">
        <Image
          src="/images/logo-inova.png"
          alt="INOVA"
          width={376}
          height={216}
          preload
          className="h-10 w-auto"
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{profissao.nome}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              CBO {profissao.cbo_code} · {profissao.area}
            </p>
          </div>
          <div
            className="shrink-0 px-3 py-1.5 rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: RIASEC_INFO[profissao.riasec_primary].cor }}
            title={`Perfil RIASEC: ${profissao.riasec_code}`}
          >
            {profissao.riasec_code}
          </div>
        </div>

        <p className="text-foreground leading-relaxed">{profissao.descricao}</p>

        <div className="rounded-xl border border-border bg-card shadow-xs p-5">
          <p className="text-sm text-muted-foreground mb-1">
            {salarioEhCaged(profissao.salario.fonte)
              ? 'Salário de contratação com carteira assinada'
              : 'Remuneração pela tabela oficial do cargo'}
          </p>
          <p className="text-lg font-semibold text-secondary">
            {fmtBRL(profissao.salario.media)}
            <span className="text-sm text-muted-foreground font-normal">
              {' '}(média; faixa {fmtBRL(profissao.salario.p25)}–{fmtBRL(profissao.salario.p75)})
            </span>
          </p>
          {salarioEhCaged(profissao.salario.fonte) && (
            <p className="text-sm text-muted-foreground mt-2">
              São valores de quem foi contratado ou saiu do emprego no período, por
              isso costumam ficar abaixo do que ganha quem tem muitos anos na área.
              Trabalho autônomo não entra na conta.
            </p>
          )}
          <p className="text-sm text-muted-foreground mt-1">
            Fonte: {profissao.salario.fonte} · ref. {profissao.salario.referencia}
          </p>
        </div>

        {/* Destaque para cursos na região e formas de ingresso */}
        <div className="rounded-xl border border-border bg-card shadow-xs p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
              <School className="h-4 w-4 text-secondary" /> Onde estudar na região
            </h2>
            <Link
              href="/?section=carreiras&tab=ingresso"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Como ingressar (ENEM, SISU, PROUNI)
            </Link>
          </div>
          {semExigencia && (
            <p className="text-sm text-muted-foreground">
              Esta profissão não exige curso técnico nem superior.
              {cursos.length > 0 ? ' Estes cursos podem ajudar:' : ' Não há um curso específico a indicar.'}
            </p>
          )}
          {!semExigencia && cursos.length === 0 && !profissao.cursos_nota && (
            <p className="text-sm text-muted-foreground">Não há um curso específico a indicar.</p>
          )}
          {cursos.length > 0 && (
            <ul className="space-y-2">
              {cursos.map((c) => (
                <li key={c.id} className="rounded-xl border border-border bg-card p-3">
                  <p className="text-sm font-medium text-foreground">
                    {c.nome}{' '}
                    <span className="text-xs font-normal text-muted-foreground">
                      · {NIVEL_LABEL[c.nivel]}
                    </span>
                  </p>
                  {c.porRegiao.length === 0 ? (
                    <p className="text-xs text-muted-foreground mt-1">
                      Não encontramos este curso presencial nas instituições pesquisadas.
                    </p>
                  ) : (
                    <dl className="mt-1.5 space-y-1">
                      {c.porRegiao.map((g) => (
                        <div key={g.regiao} className="text-xs">
                          <dt className="inline text-muted-foreground">{REGIAO_LABEL[g.regiao]}: </dt>
                          <dd className="inline">
                            {g.ofertas.map((o, i) => (
                              <span key={o.instituicao.id}>
                                {i > 0 && ', '}
                                <a
                                  href={o.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-primary hover:underline font-medium"
                                  title={o.instituicao.nome}
                                >
                                  {o.instituicao.sigla}
                                </a>
                                {o.instituicao.cidade !== REGIAO_LABEL[g.regiao] && (
                                  <span className="text-muted-foreground"> ({o.instituicao.cidade})</span>
                                )}
                                {o.instituicao.gratuita && (
                                  <span className="ml-1 rounded px-1 py-px text-[10px] font-medium bg-green-500/10 text-green-700 dark:text-green-400">
                                    gratuita
                                  </span>
                                )}
                              </span>
                            ))}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </li>
              ))}
            </ul>
          )}
          {profissao.cursos_nota && (
            <p className="text-sm text-muted-foreground">{profissao.cursos_nota}</p>
          )}
          {(cursos.length > 0 || profissao.cursos_nota) && (
            <p className="text-xs text-muted-foreground">
              Cursos presenciais, conferidos nos sites das instituições em{' '}
              {fmtData(cursosAtualizadoEm)}. Para outras cidades e cursos a distância, procure
              pelo nome do curso no{' '}
              <a
                href={EMEC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                e-MEC
              </a>
              , o cadastro oficial de cursos superiores.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card shadow-xs p-5 space-y-5">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-2.5">
              <Wrench className="h-4 w-4 text-primary" /> Atividades típicas
            </h2>
            <ul className="space-y-1.5">
              {profissao.atividades.map((a) => (
                <li key={a} className="text-sm text-muted-foreground flex items-start gap-2 leading-relaxed">
                  <span className="text-primary font-bold">·</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-border/60">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-2.5">
              <Sparkles className="h-4 w-4 text-primary" /> Habilidades
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {profissao.habilidades.map((h) => (
                <span key={h} className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-foreground/80">
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border/60 flex items-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="h-4 w-4 text-primary shrink-0" />
            <span>
              <strong className="font-medium text-foreground">{FORMACAO_LABELS[profissao.formacao_requerida]}</strong>
              {profissao.regulamentada && profissao.conselho && (
                <span> · registro no {profissao.conselho}</span>
              )}
            </span>
          </div>
        </div>

        {parecidas.length > 0 && (
          <div className="rounded-xl border border-border bg-card shadow-xs p-5 space-y-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Shuffle className="h-4 w-4 text-primary" /> Profissões parecidas
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Pela área e pelo código RIASEC em comum.
              </p>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {parecidas.map(({ profissao: p, motivo }) => (
                <li key={p.slug}>
                  <Link
                    href={`/profissoes/${p.slug}`}
                    className="flex h-full items-center gap-3 rounded-xl border border-border bg-background/50 p-3.5 hover:bg-muted/70 hover:border-primary/40 transition-colors"
                  >
                    <span
                      className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: RIASEC_INFO[p.riasec_primary].cor }}
                      title={`Perfil RIASEC: ${p.riasec_code}`}
                    >
                      {p.riasec_code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-foreground">{p.nome}</span>
                      <span className="block text-xs text-muted-foreground">{MOTIVO_LABEL[motivo]}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-xl border border-border bg-card shadow-xs p-5">
          <h2 className="flex items-center gap-2 text-base font-semibold text-foreground mb-2.5">
            <FileText className="h-4 w-4 text-primary" /> Fontes
          </h2>
          <ul className="space-y-1.5">
            {profissao.fontes.map((f) => (
              <li key={f.url}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                  <span>
                    {f.titulo}{' '}
                    <span className="text-muted-foreground">(acesso em {fmtData(f.acesso_em)})</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" />
            Atualizado em {fmtData(profissao.atualizado_em)}
          </span>
          <Link href="/metodologia" className="text-primary hover:underline">
            Metodologia e fontes
          </Link>
        </div>
      </main>
    </div>
  )
}
