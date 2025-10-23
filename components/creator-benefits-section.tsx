"use client"

import { DollarSign, Package, Calendar, TrendingUp, Users, Sparkles } from "lucide-react"

const creatorBenefits = [
  {
    icon: DollarSign,
    title: "Parcerias pagas",
    description: "Remuneração justa por conteúdo de qualidade",
  },
  {
    icon: Package,
    title: "Produto grátis",
    description: "Receba nossas gummies para testar e criar",
  },
  {
    icon: Calendar,
    title: "Briefings flexíveis",
    description: "Diretrizes que cabem na sua rotina real",
  },
  {
    icon: TrendingUp,
    title: "Crescimento conjunto",
    description: "Destaque nos nossos canais e reposts",
  },
  {
    icon: Users,
    title: "Comunidade exclusiva",
    description: "Networking com outros creators da Pibe",
  },
  {
    icon: Sparkles,
    title: "Acesso antecipado",
    description: "Seja o primeiro a conhecer novos sabores",
  },
]

export function CreatorBenefitsSection() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            O que você ganha sendo criador da Pibe
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Benefícios reais para quem cria conteúdo autêntico
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {creatorBenefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
