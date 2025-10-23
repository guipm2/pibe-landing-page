const testimonials = [
  {
    image: "/beauty-content-creator-applying-eye-product-close-.jpg",
    quote: "Finalmente produtos que respeitam meus olhos sensíveis",
  },
  {
    image: "/skincare-routine-flat-lay-clean-aesthetic.jpg",
    quote: "A qualidade das fórmulas é incomparável",
  },
  {
    image: "/woman-with-healthy-lashes-and-brows-close-up.jpg",
    quote: "Meus cílios nunca estiveram tão saudáveis",
  },
  {
    image: "/beauty-influencer-creating-content-with-products.jpg",
    quote: "Adoro fazer parte dessa comunidade",
  },
  {
    image: "/eye-makeup-removal-gentle-clean-beauty.jpg",
    quote: "Desmaquila sem irritar, é perfeito",
  },
  {
    image: "/dewy-skin-close-up-natural-beauty.jpg",
    quote: "Minha pele agradece todos os dias",
  },
]

export function SocialProofSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-balance text-foreground">
            Do seu close para o <span className="font-normal">nosso feed</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-xl overflow-hidden bg-card border border-border"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt="Conteúdo de criador B-SOIN"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-sm text-background font-medium">{item.quote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
