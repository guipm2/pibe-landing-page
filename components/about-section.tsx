"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-accent/10 via-background to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
              Quem Somos
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Acreditamos que cuidar da saúde pode e deve ser leve, gostoso e prático. Em vez de fórmulas complicadas
                e rotinas rígidas, propomos uma nova experiência com suplementos: intuitiva, saborosa e com atitude.
              </p>
              <p>Pibe é para quem quer fazer boas escolhas, sem abrir mão do prazer e da praticidade.</p>
            </div>
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold tracking-wide px-8 py-6 rounded-xl text-base group"
              asChild
            >
              <a href="https://pibebrasil.com.br" target="_blank" rel="noopener noreferrer">
                Saber mais
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px]">
            <Image
              src="/images/design-mode/Pibe%20Shooting-3167.jpg"
              alt="Criadora segurando pote de Pibe Creatina Tutti Frutti"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
