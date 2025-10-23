"use client"

import type React from "react"

import { useState } from "react"

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)

  const creatorImages = [
    "/pibe-creator-with-pink-bottles.jpg",
    "/creator-holding-chocolate-bottle.jpg",
    "/creator-on-bed-with-three-flavors.jpg",
    "/creator-holding-pink-bottle.jpg",
    "/creator-holding-pink-heart-gummy.jpg",
    "/creator-workout-selfie.jpg",
    "/hands-holding-chocolate-coffee-bottles.jpg",
  ]

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget
    const scrollPosition = container.scrollLeft
    const itemWidth = container.scrollWidth / creatorImages.length
    const newActiveSlide = Math.round(scrollPosition / itemWidth)
    setActiveSlide(newActiveSlide)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance text-accent">
              Bora criar conteúdo com a Pibe?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Crie conteúdos, receba produtos incríveis e faça parte de algo único.
            </p>
          </div>

          <div className="relative pt-8">
            <div className="flex overflow-x-auto pb-4 scrollbar-hide flex-row justify-center gap-4" onScroll={handleScroll}>
              {creatorImages.map((image, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-40 h-56 md:w-48 md:h-64 rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300 shadow-lg"
                  style={{
                    transform: `rotate(${index % 2 === 0 ? "-2deg" : "2deg"})`,
                  }}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Creator ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {creatorImages.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeSlide ? "bg-accent w-6" : "bg-muted-foreground/30"
                  }`}
                  onClick={() => {
                    const container = document.querySelector(".overflow-x-auto") as HTMLElement
                    if (container) {
                      const itemWidth = container.scrollWidth / creatorImages.length
                      container.scrollTo({ left: itemWidth * index, behavior: "smooth" })
                    }
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
