import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card">
      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-foreground">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="0.5" />
                  <text
                    x="16"
                    y="21"
                    fontSize="14"
                    fontFamily="serif"
                    textAnchor="middle"
                    fill="currentColor"
                    fontWeight="300"
                  >
                    EM
                  </text>
                </svg>
              </div>
              <div>
                <div className="font-serif text-base tracking-wide text-foreground">Dra. Elena Marques</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Cirurgia Plástica</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Precisão estética, harmonia e discrição absoluta.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm tracking-[0.1em] uppercase mb-4 text-foreground">Navegação</h3>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Início
              </Link>
              <Link
                href="/procedimentos"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Procedimentos
              </Link>
              <Link href="/concierge" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Concierge
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm tracking-[0.1em] uppercase mb-4 text-foreground">Contato</h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <p>São Paulo, SP</p>
              <p>contato@draelenamarques.com</p>
              <p>+55 11 9999-9999</p>
              <div className="flex gap-4 mt-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Dra. Elena Marques. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <span>CRM/SP 000000</span>
            <span>RQE 00000</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
