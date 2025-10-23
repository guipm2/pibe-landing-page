"use client"

import { Button } from "@/components/ui/button"
import { Coffee, Candy, Cookie } from "lucide-react"

export function ManifestoSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Product Showcase */}
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
              Gomas de creatina
            </h2>
            <p className="text-xl text-muted-foreground">Três sabores. Escolha o seu mood.</p>

            <div className="grid md:grid-cols-3 gap-8 pt-8">
              {/* Coffee Flavor */}
              <div className="p-8 rounded-2xl border-2 border-primary/20 bg-primary/5 hover:border-primary/40 transition-colors">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Coffee className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Café</h3>
                <p className="text-muted-foreground">Pra começar o dia com energia e foco</p>
              </div>

              {/* Tutti Frutti Flavor */}
              <div className="p-8 rounded-2xl border-2 border-accent/20 bg-accent/5 hover:border-accent/40 transition-colors">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Candy className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Tutti Fruti</h3>
                <p className="text-muted-foreground">Sabor marcante e divertido</p>
              </div>

              {/* Belgian Chocolate Flavor */}
              <div className="p-8 rounded-2xl border-2 border-secondary/20 bg-secondary/5 hover:border-secondary/40 transition-colors">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                  <Cookie className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Chocolate Belga</h3>
                <p className="text-muted-foreground">Indulgente e sofisticado</p>
              </div>
            </div>
          </div>

          {/* Content Ideas */}
          <div className="mt-16 pt-16 border-t border-border space-y-8">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground text-center">
              Ideias de conteúdo
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground mb-3">Rotina real</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Academia, café da manhã, dia a dia. Mostra como a Pibe cabe na sua rotina sem complicação.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground mb-3">"Cabendo no dia"</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Praticidade e portabilidade. Leva na bolsa, consome entre uma série e outra.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground mb-3">UGC em 20-30s</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Vídeos curtos e autênticos. Setup, uso, impressão de sabor e como encaixa no dia.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground mb-3">Três sabores, três moods</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Carrossel ou vídeo mostrando cada sabor com seu contexto e personalidade.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-8">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold tracking-wide px-12 py-6 rounded-xl text-base"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            >
              Quero criar com a Pibe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
