"use client"

import type React from "react"

import { Sparkles, Camera, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const benefits = [
  {
    icon: Sparkles,
    title: "Produto fotogênico",
    description: "Sabor marcante e zero complicação. Gomas de creatina que rendem takes deliciosos.",
  },
  {
    icon: Camera,
    title: "Conteúdo real",
    description: "Vida de verdade, não promessa milagrosa. Cabe na rotina sem estresse.",
  },
  {
    icon: TrendingUp,
    title: "Marca que curte influência",
    description: "Visual forte, Instagram ativo e cultura de parcerias sinceras.",
  },
]

export function BenefitsCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget
    const scrollPosition = container.scrollLeft
    const itemWidth = container.scrollWidth / benefits.length
    const newActiveSlide = Math.round(scrollPosition / itemWidth)
    setActiveSlide(newActiveSlide)
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance text-foreground">
            Por que Pibe?
          </h2>
        </div>

        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide" onScroll={handleScroll}>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex-none w-[85vw] sm:w-[400px] snap-center p-8 rounded-2xl border border-border bg-card"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {benefits.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeSlide ? "bg-accent w-6" : "bg-muted-foreground/30"
                }`}
                onClick={() => {
                  const container = document.querySelector(".snap-x") as HTMLElement
                  if (container) {
                    const itemWidth = container.scrollWidth / benefits.length
                    container.scrollTo({ left: itemWidth * index, behavior: "smooth" })
                  }
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold tracking-wide px-12 py-6 rounded-xl text-base"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Bora criar juntos
          </Button>
        </div>
      </div>
    </section>
  )
}
