'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Home, FileText, Briefcase, Users, User } from 'lucide-react'

export type Section = 'inicio' | 'teste' | 'carreiras' | 'comunidade' | 'perfil'

interface BottomNavigationProps {
  activeSection: Section
  onNavigate: (section: Section) => void
  /** Uso sem conta: a barra lateral (computador) mostra Criar conta / Entrar. */
  visitante?: boolean
}

const navItems: { id: Section; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'teste', label: 'Teste', icon: FileText },
  { id: 'carreiras', label: 'Carreiras', icon: Briefcase },
  { id: 'comunidade', label: 'Comunidade', icon: Users },
  { id: 'perfil', label: 'Perfil', icon: User },
]

export function BottomNavigation({ activeSection, onNavigate, visitante = false }: BottomNavigationProps) {
  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/90 backdrop-blur-md border-t border-border/60 md:hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className={`h-5 w-5 transition-transform ${isActive ? 'text-primary scale-105' : ''}`} />
                <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 w-10 h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 z-40 w-56 flex-col bg-card/95 border-r border-border/60">
        <div className="px-5 pt-6 pb-4">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            title="Voltar para o início"
          >
            <Image
              src="/images/logo-inova.png"
              alt="INOVA"
              width={376}
              height={216}
              preload
              className="h-9 w-auto"
            />
          </button>
        </div>
        
        <div className="flex-1 px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                  isActive 
                    ? 'bg-primary/10 text-primary font-semibold' 
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground font-medium'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-primary" aria-hidden="true" />
                )}
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="p-4">
          {visitante ? (
            <div className="flex flex-col gap-2">
              <Link
                href="/auth/cadastro"
                className="w-full px-4 py-2 text-sm font-semibold text-center bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              >
                Criar conta
              </Link>
              <Link
                href="/auth/login"
                className="w-full px-4 py-2 text-sm font-medium text-center border border-border/80 text-foreground rounded-full hover:bg-muted transition-colors"
              >
                Entrar
              </Link>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground text-center">
              INOVA · Vale do Paranhana
            </p>
          )}
        </div>
      </nav>
    </>
  )
}
