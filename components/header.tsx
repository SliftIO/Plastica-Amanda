"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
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
            <div className="hidden lg:block">
              <div className="font-serif text-lg tracking-wide text-foreground">Dra. Elena Marques</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Cirurgia Plástica</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm tracking-wide hover:text-primary transition-colors">
              Início
            </Link>
            <Link href="/procedimentos" className="text-sm tracking-wide hover:text-primary transition-colors">
              Procedimentos
            </Link>
            <Link href="/concierge" className="text-sm tracking-wide hover:text-primary transition-colors">
              Concierge
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/concierge"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20"
            >
              Agendamento Reservado
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            <Link
              href="/"
              className="text-sm tracking-wide hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              href="/procedimentos"
              className="text-sm tracking-wide hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Procedimentos
            </Link>
            <Link
              href="/concierge"
              className="text-sm tracking-wide hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Concierge
            </Link>
            <Link
              href="/concierge"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20 mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Agendamento Reservado
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
