"use client"

import { Button } from "@/components/ui/button"

const steps = [
  {
    number: "01",
    title: "Inscreva-se",
    description: "Preencha o formulário com seus dados e métricas",
  },
  {
    number: "02",
    title: "Receba briefing + produto",
    description: "Enviamos diretrizes simples e produto elegível",
  },
  {
    number: "03",
    title: "Publique e marque @pibebr",
    description: "Crie conteúdo real e marque a gente",
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            Como funciona?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Processo simples e direto. Sem complicação, só criação.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center space-y-4 p-8 rounded-2xl border border-border bg-card">
              <div className="text-5xl font-bold mb-2 text-accent">{step.number}</div>
              <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold tracking-wide px-12 py-6 rounded-xl text-base"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Quero ser creator da Pibe
          </Button>
        </div>
      </div>
    </section>
  )
}
