"use client"

import { Button } from "@/components/ui/button"
import { ArrowUp } from "lucide-react"

export function CTASection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="py-16 md:py-24 bg-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-accent-foreground">
            Bora fazer parte do time de creators da Pibe?
          </h2>
          <p className="text-lg md:text-xl text-accent-foreground/80 leading-relaxed max-w-2xl mx-auto">
            Preencha o formulário e comece a criar conteúdo autêntico com a gente
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="font-semibold tracking-wide px-12 py-6 rounded-xl text-base group"
            onClick={scrollToTop}
          >
            Quero ser creator da Pibe
            <ArrowUp className="ml-2 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
