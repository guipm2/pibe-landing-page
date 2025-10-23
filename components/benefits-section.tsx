"use client"

import { Activity, Dumbbell, Brain, Zap } from "lucide-react"

const benefits = [
  {
    icon: Activity,
    title: "Recuperação muscular",
    description:
      "Nossas gummies aceleram a recuperação depois do treino, ajudando você a voltar ao ritmo com mais leveza, disposição e sabor.",
    color: "purple",
  },
  {
    icon: Dumbbell,
    title: "Força corporal",
    description:
      "A creatina te dá aquele empurrão extra. Mais força e resistência para seus treinos sem abrir mão da praticidade e do prazer.",
    color: "blue",
  },
  {
    icon: Brain,
    title: "Aumento cognitivo",
    description:
      "Muito além do físico: nossas gummies também apoiam sua mente, trazendo mais foco, clareza e equilíbrio para o dia a dia.",
    color: "green",
  },
  {
    icon: Zap,
    title: "Aumento de energia",
    description:
      "Energia para viver tudo com atitude. A PIBE ajuda suas células a manterem o gás para treinar, trabalhar e curtir a vida.",
    color: "orange",
  },
]

const colorClasses = {
  purple: "bg-purple-100 text-purple-600",
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  orange: "bg-orange-100 text-orange-600",
}

export function BenefitsSection() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            Nossas gummies são completas
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Sabor marcante e uma proposta clara: fazer parte da vida real
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="text-center space-y-4 p-6 rounded-2xl border border-border bg-card hover:border-accent/50 transition-colors"
              >
                <div
                  className={`w-16 h-16 rounded-full ${colorClasses[benefit.color as keyof typeof colorClasses]} flex items-center justify-center mx-auto`}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
