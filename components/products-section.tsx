const products = [
  {
    name: "Demaquilante Ocular",
    benefit: "Remove até à prova d'água, sem agredir.",
    image: "/eye-makeup-remover-bottle-clean-beauty-minimal-aes.jpg",
  },
  {
    name: "Gel Fortalecedor Cílios & Sobrancelhas",
    benefit: "Força e aparência saudável na moldura do olhar.",
    image: "/lash-and-brow-serum-clean-beauty-minimal-aesthetic.jpg",
  },
  {
    name: "Bruma Equilibrante",
    benefit: "Ajuda a regular o microbioma; fixa a make sem ressecar.",
    image: "/facial-mist-spray-clean-beauty-minimal-aesthetic.jpg",
  },
]

export function ProductsSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-balance text-foreground">
            Produtos que você pode <span className="font-normal">cocriar</span>
          </h2>
          <p className="text-sm text-muted-foreground">Exemplos de linhas que você pode cocriar conteúdos.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div key={index} className="group space-y-6">
              <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-border">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-2 text-center">
                <h3 className="text-xl font-medium text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
