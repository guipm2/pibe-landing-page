"use client"

import { CheckCircle2, XCircle, AlertCircle, Sparkles } from "lucide-react"

const rules = [
  {
    icon: CheckCircle2,
    title: "Conteúdo autêntico",
    description: "Mostre a Pibe na sua rotina real, sem forçar",
    type: "do" as const,
  },
  {
    icon: CheckCircle2,
    title: "Marque @pibebr",
    description: "Sempre identifique a marca nos seus posts",
    type: "do" as const,
  },
  {
    icon: CheckCircle2,
    title: "Respeite os prazos",
    description: "Combinamos juntos e contamos com você",
    type: "do" as const,
  },
  {
    icon: XCircle,
    title: "Promessas milagrosas",
    description: "Nada de resultados irreais ou exagerados",
    type: "dont" as const,
  },
  {
    icon: XCircle,
    title: "Conteúdo genérico",
    description: "Evite fotos de banco de imagens ou clichês",
    type: "dont" as const,
  },
  {
    icon: AlertCircle,
    title: "Dúvidas?",
    description: "Sempre pode perguntar antes de publicar",
    type: "info" as const,
  },
]

export function BasicRulesSection() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm">
            <Sparkles className="w-4 h-4" />
            Regras básicas
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            O que esperamos de você
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Diretrizes simples para uma parceria transparente e produtiva
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {rules.map((rule, index) => {
            const Icon = rule.icon
            return (
              <div
                key={index}
                className={`p-6 rounded-2xl border ${
                  rule.type === "do"
                    ? "border-green-500/20 bg-green-500/5"
                    : rule.type === "dont"
                      ? "border-red-500/20 bg-red-500/5"
                      : "border-blue-500/20 bg-blue-500/5"
                }`}
              >
                <Icon
                  className={`w-8 h-8 mb-4 ${
                    rule.type === "do" ? "text-green-500" : rule.type === "dont" ? "text-red-500" : "text-blue-500"
                  }`}
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">{rule.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{rule.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
