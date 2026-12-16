'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RIASEC_INFO, type RIASECType } from '@/lib/types'
import { Target, Briefcase, Building2, ArrowRight, Sparkles, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import type { Section } from '@/components/bottom-navigation'
import { ConviteConta } from '@/components/convite-conta'
import { abrirGuiaNaAba } from '@/components/sections/careers-section'
import { pontuar } from '@/lib/instruments'
import { lerTestePendente } from '@/lib/teste-pendente'

interface HomeSectionProps {
  onNavigate: (section: Section) => void
}

export function HomeSection({ onNavigate }: HomeSectionProps) {
  const { user, profile, testResults } = useAuth()
  // Modo visitante (sem conta): vale o resultado do teste guardado no navegador.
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

  return (
    <div className="space-y-6 section-enter">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-primary to-secondary p-6 sm:p-7 text-white shadow-md shadow-primary/15">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-4 -bottom-4 opacity-15">
          <Sparkles className="h-32 w-32" />
        </div>
        <div className="relative z-10">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold tracking-wide uppercase mb-2">
            Vale do Paranhana · RS
          </span>
          <p className="text-sm text-white/90 mb-0.5">{visitante ? 'Olá!' : `Olá, ${profile?.display_name}!`}</p>
          <h1 className="text-2xl font-bold tracking-tight mb-1.5">Bem-vindo ao INOVA</h1>
          <p className="text-sm text-white/90 max-w-md leading-relaxed">
            Explore seus interesses, compare profissões com dados reais e descubra onde estudar na região.
          </p>
        </div>
      </div>

      {/* Last Test Result */}
      {topTipos.length > 0 ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Seu Perfil RIASEC
            </CardTitle>
            <CardDescription>
              Resultado do seu último teste
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {topTipos.map((tipo, index) => (
                <div
                  key={tipo}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-white"
                  style={{ backgroundColor: RIASEC_INFO[tipo].cor }}
                >
                  <span className="font-bold">{index + 1}°</span>
                  <span className="font-medium">{RIASEC_INFO[tipo].nome}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onNavigate(visitante ? 'teste' : 'perfil')}
              >
                Ver detalhes
              </Button>
              <Button
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => onNavigate('carreiras')}
              >
                Explorar carreiras
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Explore seus interesses</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Faça o teste RIASEC sem precisar criar conta e descubra profissões alinhadas ao seu perfil
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => onNavigate('teste')}
                >
                  Explorar meus interesses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    abrirGuiaNaAba(user?.id, 'universidades')
                    onNavigate('carreiras')
                  }}
                >
                  <Building2 className="mr-2 h-4 w-4 text-secondary" />
                  Onde estudar na região
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <Card className="card-hover cursor-pointer" onClick={() => onNavigate('teste')}>
          <CardContent className="pt-5 pb-4 px-2 sm:px-6 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center mb-2.5">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground text-xs sm:text-sm">Interesses</h3>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Teste RIASEC</p>
          </CardContent>
        </Card>

        <Card
          className="card-hover cursor-pointer"
          onClick={() => {
            abrirGuiaNaAba(user?.id, 'profissoes')
            onNavigate('carreiras')
          }}
        >
          <CardContent className="pt-5 pb-4 px-2 sm:px-6 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-secondary/10 flex items-center justify-center mb-2.5">
              <Briefcase className="h-5 w-5 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground text-xs sm:text-sm">Profissões</h3>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">80 fichas do guia</p>
          </CardContent>
        </Card>

        <Card
          className="card-hover cursor-pointer"
          onClick={() => {
            abrirGuiaNaAba(user?.id, 'universidades')
            onNavigate('carreiras')
          }}
        >
          <CardContent className="pt-5 pb-4 px-2 sm:px-6 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center mb-2.5">
              <Building2 className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground text-xs sm:text-sm">Onde estudar</h3>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Cursos na região</p>
          </CardContent>
        </Card>
      </div>

      {visitante && (
        <ConviteConta
          titulo="Crie sua conta grátis"
          descricao="Guarde o resultado do teste, acompanhe seu histórico, ganhe badges e participe da comunidade."
        />
      )}

      {/* About INOVA */}
      <Card className="bg-muted/30">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 mb-4">
            <Image
              src="/images/logo-inova.png"
              alt="INOVA"
              width={376}
              height={216}
              className="h-8 w-auto"
            />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            O INOVA é uma plataforma de apoio à orientação profissional desenvolvida para estudantes 
            do Vale do Paranhana/RS. Baseada no modelo RIASEC de John Holland, oferecemos ferramentas 
            de autoconhecimento e conexão com experiências reais de profissionais.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            Este instrumento não substitui a avaliação de um psicólogo ou orientador profissional habilitado (CFP).
          </p>
        </CardContent>
      </Card>
    </div>
  )
}