"use client"

import { useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronDown,
  Mail,
} from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { RIASEC_INFO, type RIASECType } from '@/lib/types'
import { PROFISSOES } from '@/lib/guia'
import { pontuar } from '@/lib/instruments'
import { lerTestePendente } from '@/lib/teste-pendente'
import type { Section } from '@/components/bottom-navigation'

const EMAIL_CONTATO = 'contat3.inova@gmail.com'

// Ordem R-I-A-S-E-C: é a ordem dos vértices no hexágono de Holland.
const TIPOS = Object.keys(RIASEC_INFO) as RIASECType[]

// Uma profissão de cada tipo RIASEC (a primeira em ordem alfabética), para
// mostrar a variedade do guia sem fixar quantas fichas existem.
const PROFISSOES_EM_DESTAQUE = TIPOS.map((tipo) =>
  PROFISSOES.filter((p) => p.riasec_primary === tipo).sort((a, b) =>
    a.nome.localeCompare(b.nome, 'pt-BR'),
  )[0],
).filter(Boolean)

const passos = [
  {
    numero: '01',
    titulo: 'Explore seus interesses',
    descricao:
      'Responda o quanto você gostaria de fazer algumas atividades de trabalho. Leva poucos minutos e não exige conta.',
  },
  {
    numero: '02',
    titulo: 'Conheça seu perfil',
    descricao:
      'Veja na hora seus três tipos RIASEC predominantes no hexágono de Holland e o que cada um indica.',
  },
  {
    numero: '03',
    titulo: 'Escolha onde estudar',
    descricao:
      'Compare profissões com salários reais e veja instituições do Vale do Paranhana com os cursos e formas de ingresso.',
  },
]

const recursos: {
  titulo: string
  descricao: string
  cor: string
  acao: string
  section: Section
  tab?: 'profissoes' | 'ingresso' | 'universidades'
}[] = [
  {
    titulo: 'Teste de interesses RIASEC',
    descricao:
      'Baseado na teoria dos interesses profissionais de John Holland, com resultado imediato no hexágono.',
    cor: 'var(--primary)',
    acao: 'Fazer teste agora',
    section: 'teste',
  },
  {
    titulo: 'Guia de profissões e cursos',
    descricao:
      '80 fichas com atividades, faixa salarial (Novo CAGED), cursos presenciais da região e formas de ingresso.',
    cor: 'var(--secondary)',
    acao: 'Abrir guia de profissões',
    section: 'carreiras',
    tab: 'profissoes',
  },
  {
    titulo: 'Comunidade e especialistas',
    descricao:
      'Depoimentos de quem já atua na área e fórum de dúvidas com profissionais verificados.',
    cor: 'var(--accent)',
    acao: 'Conhecer comunidade',
    section: 'comunidade',
  },
]

const perguntas: { pergunta: string; resposta: ReactNode }[] = [
  {
    pergunta: 'O INOVA é gratuito?',
    resposta: 'Sim. Todas as funções do site são gratuitas.',
  },
  {
    pergunta: 'Preciso criar uma conta?',
    resposta:
      'Não para fazer o teste e consultar o guia de profissões. A conta é necessária para participar da comunidade e guardar o histórico dos seus resultados.',
  },
  {
    pergunta: 'Meu resultado fica salvo?',
    resposta:
      'Com conta, sim: ele fica no seu perfil. Sem conta, o resultado fica apenas no seu navegador e não é enviado ao INOVA. Se você criar uma conta depois, no mesmo navegador, ele é salvo nela.',
  },
  {
    pergunta: 'O resultado do teste é definitivo?',
    resposta: (
      <>
        Não. O teste é uma ferramenta de autoconhecimento: mostra quais tipos de
        atividade mais combinam com seus interesses, como ponto de partida para
        explorar. Ele não substitui um psicólogo ou orientador profissional.{' '}
        <Link href="/metodologia" className="text-primary font-medium hover:underline">
          Veja a metodologia
        </Link>
        .
      </>
    ),
  },
  {
    pergunta: 'O que acontece com os meus dados?',
    resposta: (
      <>
        Seus dados não são vendidos nem compartilhados para fins comerciais, e
        você pode excluir sua conta quando quiser. Os detalhes estão na{' '}
        <Link href="/privacidade" className="text-primary font-medium hover:underline">
          Política de Privacidade
        </Link>
        .
      </>
    ),
  },
]

function Rotulo({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-wider text-secondary mb-3">
      {children}
    </p>
  )
}

// Hexágono de Holland: os seis tipos nos vértices, na ordem R-I-A-S-E-C.
// Tipos vizinhos no hexágono são mais parecidos entre si; opostos, mais diferentes.
function HexagonoHolland() {
  const c = 160
  const raio = 115
  const pontos = TIPOS.map((tipo, i) => {
    const ang = ((-120 + i * 60) * Math.PI) / 180
    return {
      tipo,
      x: Math.round((c + raio * Math.cos(ang)) * 100) / 100,
      y: Math.round((c + raio * Math.sin(ang)) * 100) / 100,
    }
  })
  const contorno = pontos.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full max-w-[340px] mx-auto"
      role="img"
      aria-label="Hexágono de Holland com os seis tipos de interesse: Realista, Investigativo, Artístico, Social, Empreendedor e Convencional"
    >
      <defs>
        <linearGradient id="hex-fundo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <polygon points={contorno} fill="url(#hex-fundo)" stroke="var(--border)" strokeWidth="2" />
      {pontos.slice(0, 3).map((p, i) => {
        const oposto = pontos[i + 3]
        return (
          <line
            key={p.tipo}
            x1={p.x}
            y1={p.y}
            x2={oposto.x}
            y2={oposto.y}
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        )
      })}
      {pontos.map((p) => (
        <g key={p.tipo}>
          <circle cx={p.x} cy={p.y} r="30" fill={RIASEC_INFO[p.tipo].cor} opacity="0.18" />
          <circle cx={p.x} cy={p.y} r="23" fill={RIASEC_INFO[p.tipo].cor} />
          <text
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fff"
            fontSize="20"
            fontWeight="700"
          >
            {p.tipo}
          </text>
        </g>
      ))}
    </svg>
  )
}

// Bússola de carreiras: rosa dos ventos com o hexágono de Holland translúcido,
// agulha direcional central e os 6 polos RIASEC em destaque.
function IlustracaoCaminhos() {
  const cx = 210
  const cy = 190
  const raio = 122
  const pontos = TIPOS.map((tipo, i) => {
    const ang = ((-90 + i * 60) * Math.PI) / 180
    return {
      tipo,
      nome: RIASEC_INFO[tipo].nome,
      cor: RIASEC_INFO[tipo].cor,
      x: Math.round((cx + raio * Math.cos(ang)) * 100) / 100,
      y: Math.round((cy + raio * Math.sin(ang)) * 100) / 100,
    }
  })

  // Polígono assimétrico suave simulando um perfil RIASEC dentro da bússola
  const pesos = [0.58, 0.88, 0.72, 0.78, 0.45, 0.52]
  const hexPerfil = TIPOS.map((_, i) => {
    const ang = ((-90 + i * 60) * Math.PI) / 180
    const r = raio * pesos[i]
    return `${Math.round((cx + r * Math.cos(ang)) * 100) / 100},${Math.round((cy + r * Math.sin(ang)) * 100) / 100}`
  }).join(' ')

  const hexExterno = pontos.map((p) => `${p.x},${p.y}`).join(' ')

  // Marcações finas da rosa dos ventos a cada 15°
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const ang = (i * 15 * Math.PI) / 180
    const r1 = i % 2 === 0 ? 144 : 148
    const r2 = 155
    return {
      x1: cx + r1 * Math.cos(ang),
      y1: cy + r1 * Math.sin(ang),
      x2: cx + r2 * Math.cos(ang),
      y2: cy + r2 * Math.sin(ang),
      major: i % 4 === 0,
    }
  })

  return (
    <div className="relative w-full max-w-[430px] mx-auto select-none" aria-hidden="true">
      <div className="absolute inset-8 rounded-full bg-linear-to-tr from-primary/12 via-secondary/12 to-transparent blur-2xl" />

      <svg viewBox="0 0 420 380" className="relative w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="bussola-anel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="bussola-perfil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="agulha-norte" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--secondary)" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
          <filter id="node-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Anel externo da bússola */}
        <circle cx={cx} cy={cy} r={155} fill="white" fillOpacity="0.6" stroke="url(#bussola-anel)" strokeWidth="1.5" />
        <g className="compass-spin">
          <circle cx={cx} cy={cy} r={155} fill="none" />
          <circle cx={cx} cy={cy} r={142} fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5" />
          {/* Marcações de grau */}
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? 'var(--primary)' : 'var(--border)'}
              strokeOpacity={t.major ? 0.65 : 0.9}
              strokeWidth={t.major ? 2 : 1}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Hexágono estrutural e teia interna */}
        <polygon points={hexExterno} fill="white" fillOpacity="0.72" stroke="var(--border)" strokeWidth="1.25" />
        {[0.66, 0.35].map((escala) => (
          <polygon
            key={escala}
            points={TIPOS.map((_, i) => {
              const ang = ((-90 + i * 60) * Math.PI) / 180
              const r = raio * escala
              return `${cx + r * Math.cos(ang)},${cy + r * Math.sin(ang)}`
            }).join(' ')}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}

        {/* Eixos até os 6 polos */}
        {pontos.map((p) => (
          <line
            key={`axis-${p.tipo}`}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}

        {/* Área do perfil simulado com pulso suave */}
        <polygon
          points={hexPerfil}
          fill="url(#bussola-perfil)"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinejoin="round"
          className="compass-pulse"
        />

        {/* Agulha da bússola com movimento suave no centro */}
        <g className="compass-needle">
          <circle cx={cx} cy={cy} r={38} fill="none" />
          <g transform={`translate(${cx}, ${cy})`}>
            <polygon points="0,-36 8,0 -8,0" fill="url(#agulha-norte)" />
            <polygon points="0,36 8,0 -8,0" fill="#CBD5E1" />
            <circle cx="0" cy="0" r="6" fill="white" stroke="var(--primary)" strokeWidth="2.5" />
          </g>
        </g>

        {/* Polos RIASEC */}
        {pontos.map((p) => (
          <g key={p.tipo} filter="url(#node-shadow)">
            <circle cx={p.x} cy={p.y} r="19" fill={p.cor} stroke="white" strokeWidth="2.5" />
            <text
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#fff"
              fontSize="13.5"
              fontWeight="800"
            >
              {p.tipo}
            </text>
          </g>
        ))}
      </svg>

      {/* Badges ilustrativas flutuantes */}
      <div className="hero-float absolute -top-1 right-2 sm:right-4 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-lg shadow-primary/10 border border-border/60 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
        <span className="text-xs font-semibold text-foreground">80 profissões · CBO</span>
      </div>

      <div className="hero-float-slow absolute bottom-3 left-0 sm:left-2 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-lg shadow-primary/10 border border-border/60 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-primary" />
        <span className="text-xs font-semibold text-foreground">Cursos no Vale do Paranhana</span>
      </div>
    </div>
  )
}

interface LandingPageProps {
  onNavigate?: (section: Section, tab?: 'profissoes' | 'ingresso' | 'universidades') => void
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { user, profile, testResults } = useAuth()
  const visitante = !user || !profile
  const lastTest = testResults?.[0] ?? null
  const [topVisitante] = useState<RIASECType[]>(() => {
    if (!visitante) return []
    const pendente = lerTestePendente()
    return pendente ? pontuar(pendente.respostas).top3 : []
  })
  const topTipos: RIASECType[] = lastTest
    ? ([lastTest.primary_type, lastTest.secondary_type, lastTest.tertiary_type].filter(Boolean) as RIASECType[])
    : topVisitante

  const irPara = (section: Section, tab?: 'profissoes' | 'ingresso' | 'universidades') => {
    if (onNavigate) {
      onNavigate(section, tab)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero unificado */}
      <section className="relative overflow-hidden px-4 pt-6 pb-12 md:py-8 md:min-h-dvh md:flex md:flex-col bg-linear-to-b from-white to-background">
        {/* Faixa rápida rente ao topo para quem já fez o teste */}
        {topTipos.length > 0 && (
          <div className="relative w-full max-w-6xl mx-auto mb-6 md:mb-0 section-enter">
            <div className="rounded-2xl bg-card border border-border/60 shadow-xs p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
                <span className="text-sm font-medium text-foreground">
                  {visitante
                    ? 'Seu último perfil:'
                    : `Olá, ${profile?.display_name?.split(' ')[0]} · seu perfil:`}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {topTipos.map((tipo, i) => (
                    <span
                      key={tipo}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted/80 text-foreground"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: RIASEC_INFO[tipo].cor }}
                      />
                      <span>{i + 1}° {RIASEC_INFO[tipo].nome}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => irPara(visitante ? 'teste' : 'perfil')}
                  className="px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-semibold border border-border/80 hover:bg-muted transition-colors text-center"
                >
                  Ver detalhes
                </button>
                <button
                  type="button"
                  onClick={() => irPara('carreiras', 'profissoes')}
                  className="px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1"
                >
                  Explorar profissões
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="relative w-full max-w-6xl mx-auto md:flex-1 md:flex md:items-center section-enter">
          <div className="w-full grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-10 lg:gap-8 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-bold tracking-tight text-foreground leading-[1.1] text-balance">
                Explore seus interesses e encontre onde estudar no{' '}
                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  INOVA
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty leading-relaxed">
                Faça o teste de interesses, compare profissões com dados reais do mercado e descubra cursos presenciais na região — tudo visível e sem precisar criar conta.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                <Link
                  href="/?section=teste"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      irPara('teste')
                    }
                  }}
                  className="group w-full sm:w-auto px-7 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full shadow-md shadow-primary/20 hover:bg-primary/90 hover:shadow-lg motion-safe:hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  Explorar meus interesses
                  <ArrowRight className="w-5 h-5 motion-safe:group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/?section=carreiras&tab=universidades"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      irPara('carreiras', 'universidades')
                    }
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 bg-white border border-border/80 text-foreground font-semibold rounded-full hover:border-secondary/60 hover:text-secondary shadow-xs motion-safe:hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  Encontrar cursos na região
                </Link>
              </div>

              {/* Atalhos diretos para nada ficar escondido */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm">
                <button
                  type="button"
                  onClick={() => irPara('carreiras', 'profissoes')}
                  className="font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  Guia de profissões (80) →
                </button>
                <button
                  type="button"
                  onClick={() => irPara('carreiras', 'ingresso')}
                  className="font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  Formas de ingresso →
                </button>
                <button
                  type="button"
                  onClick={() => irPara('comunidade')}
                  className="font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  Comunidade →
                </button>
              </div>
            </div>

            <IlustracaoCaminhos />
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="px-4 py-14 md:py-18 bg-muted/35">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Rotulo>Como funciona</Rotulo>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
              Do interesse à escolha em três passos
            </h2>
          </div>
          <ol className="grid md:grid-cols-3 gap-6 md:gap-8">
            {passos.map((passo) => (
              <li
                key={passo.titulo}
                className="bg-white/90 rounded-2xl p-6 shadow-xs border border-border/50"
              >
                <span className="text-3xl font-extrabold tracking-tight bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {passo.numero}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{passo.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{passo.descricao}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tipos RIASEC */}
      <section className="px-4 py-14 md:py-18 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-center">
          <div>
            <div className="text-center lg:text-left mb-8">
              <Rotulo>A teoria por trás do teste</Rotulo>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
                Os 6 tipos de interesse RIASEC
              </h2>
              <p className="mt-4 text-muted-foreground text-pretty">
                Segundo John Holland, os interesses profissionais se organizam em seis
                tipos. Todo mundo tem um pouco de cada um; o teste mostra quais se
                destacam em você. No hexágono, tipos vizinhos são mais parecidos entre si.
              </p>
            </div>
            <HexagonoHolland />
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {TIPOS.map((tipo) => {
              const info = RIASEC_INFO[tipo]
              return (
                <li
                  key={tipo}
                  className="relative overflow-hidden bg-card p-5 rounded-2xl border border-border shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -top-6 w-20 h-20 rounded-full opacity-10"
                    style={{ backgroundColor: info.cor }}
                  />
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: info.cor }}
                    >
                      {tipo}
                    </span>
                    <h3 className="font-semibold text-foreground">{info.nome}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{info.descricao}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Profissões em destaque */}
      <section className="px-4 py-14 md:py-18 bg-linear-to-b from-primary/[0.03] to-secondary/[0.05]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="max-w-2xl text-center md:text-left">
              <Rotulo>Guia de profissões</Rotulo>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
                Conheça profissões de todos os tipos
              </h2>
              <p className="mt-4 text-muted-foreground text-pretty">
                Cada profissão tem uma ficha com o que se faz no dia a dia, a formação
                necessária, a faixa salarial e as fontes das informações.
              </p>
            </div>
            <Link
              href="/?section=carreiras&tab=profissoes"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  irPara('carreiras', 'profissoes')
                }
              }}
              className="hidden md:inline-flex shrink-0 items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border text-foreground font-medium hover:border-primary/40 hover:text-primary transition-colors"
            >
              Ver todas as profissões
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROFISSOES_EM_DESTAQUE.map((p) => {
              const cor = RIASEC_INFO[p.riasec_primary].cor
              return (
                <Link
                  key={p.slug}
                  href={`/profissoes/${p.slug}`}
                  className="group relative overflow-hidden bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-200 flex flex-col"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: cor }}
                  />
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {p.nome}
                    </h3>
                    <div className="flex gap-1 shrink-0" aria-label={`Código RIASEC ${p.riasec_code}`}>
                      {[...p.riasec_code].map((letra) => (
                        <span
                          key={letra}
                          className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[11px] font-bold"
                          style={{ backgroundColor: RIASEC_INFO[letra as RIASECType].cor }}
                        >
                          {letra}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground mb-3">{p.area}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3 flex-1">{p.descricao}</p>
                  <span className="mt-5 text-sm font-semibold text-primary inline-flex items-center gap-1">
                    Ver ficha
                    <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              )
            })}
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link
              href="/?section=carreiras&tab=profissoes"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  irPara('carreiras', 'profissoes')
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border text-foreground font-medium hover:border-primary/40 hover:text-primary transition-colors"
            >
              Ver todas as profissões
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* O que você encontra */}
      <section className="px-4 py-14 md:py-18 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Rotulo>Na plataforma</Rotulo>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
              O que você encontra no INOVA
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recursos.map((r) => (
              <div
                key={r.titulo}
                className="relative overflow-hidden bg-card p-7 rounded-2xl border border-border/60 shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: r.cor }}
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">{r.titulo}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{r.descricao}</p>
                <button
                  type="button"
                  onClick={() => irPara(r.section, r.tab)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline w-fit"
                >
                  {r.acao}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="px-4 py-14 md:py-18 bg-muted/35">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-16">
          <div className="text-center lg:text-left">
            <Rotulo>Dúvidas</Rotulo>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
              Perguntas frequentes
            </h2>
            <p className="mt-4 text-muted-foreground">
              Não encontrou o que procurava? Fale com a gente.
            </p>
            <a
              href={`mailto:${EMAIL_CONTATO}`}
              className="group mt-6 inline-flex items-center gap-4 p-4 pr-6 rounded-2xl bg-primary/5 border border-primary/15 hover:border-primary/40 transition-colors text-left max-w-full"
            >
              <span className="w-12 h-12 shrink-0 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">Escreva para</span>
                <span className="block font-semibold text-primary break-all group-hover:underline">
                  {EMAIL_CONTATO}
                </span>
              </span>
            </a>
          </div>
          <div className="space-y-3">
            {perguntas.map(({ pergunta, resposta }) => (
              <details
                key={pergunta}
                className="group rounded-2xl border border-border bg-background open:bg-card open:shadow-sm transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {pergunta}
                  <span className="w-8 h-8 shrink-0 rounded-full bg-muted flex items-center justify-center group-open:bg-primary group-open:text-primary-foreground transition-colors">
                    <ChevronDown
                      className="w-4 h-4 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <div className="px-6 pb-6 -mt-1 text-muted-foreground leading-relaxed">{resposta}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-4 py-14 md:py-18 bg-white">
        <div className="relative overflow-hidden max-w-5xl mx-auto rounded-3xl bg-linear-to-br from-primary to-secondary px-6 py-14 md:px-14 text-center shadow-xl shadow-primary/15">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-16 w-96 h-96 rounded-full bg-white/10" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              Pronto para começar?
            </h2>
            <p className="mt-4 text-lg text-white/85 max-w-xl mx-auto">
              Faça o teste e descubra quais profissões combinam com você.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/?section=teste"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 sm:px-8 py-4 bg-white text-primary font-semibold rounded-full shadow-lg hover:bg-white/90 transition-colors"
              >
                Explorar meus interesses
                <ArrowRight className="w-5 h-5 motion-safe:group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/?section=carreiras&tab=universidades"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 sm:px-8 py-4 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-colors"
              >
                Encontrar cursos na região
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 pt-12 pb-8 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="text-center md:text-left">
              <Image
                src="/images/logo-inova.png"
                alt="INOVA"
                width={376}
                height={216}
                className="h-9 w-auto mx-auto md:mx-0"
              />
              <p className="mt-3 text-sm text-muted-foreground max-w-xs">
                Plataforma de Apoio à Orientação Profissional
                <br />
                Vale do Paranhana/RS
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <Link href="/metodologia" className="hover:text-foreground transition-colors">
                Metodologia
              </Link>
              <Link href="/termos" className="hover:text-foreground transition-colors">
                Termos
              </Link>
              <Link href="/privacidade" className="hover:text-foreground transition-colors">
                Privacidade
              </Link>
              <a
                href={`mailto:${EMAIL_CONTATO}`}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Contato
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
