import { Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-[rgba(237,82,82,1)]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-bold tracking-tight text-primary-foreground">Pibe</div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-primary-foreground/80">
            <a
              href="https://pibebrasil.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors"
            >
              Site oficial
            </a>
            <a
              href="https://pibebrasil.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors"
            >
              Produtos
            </a>
            <a
              href="https://instagram.com/pibebr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              @pibebr
            </a>
          </nav>
        </div>

        <div className="mt-8 text-center text-sm text-primary-foreground/70">
          © {new Date().getFullYear()} Pibe. Creatina em gummies que cabe na sua rotina.
        </div>
      </div>
    </footer>
  )
}
