"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const procedures = [
  {
    category: "Face",
    items: [
      {
        name: "Rinoplastia",
        description: "Cirurgia de nariz para harmonia facial",
        details: "Refinamento das estruturas nasais respeitando características étnicas e faciais.",
        recovery: "Recuperação de 2-3 semanas para atividades sociais",
      },
      {
        name: "Lifting Facial",
        description: "Rejuvenescimento do terço médio e inferior da face",
        details: "Técnicas avançadas para resultados naturais e duradouros.",
        recovery: "Recuperação de 3-4 semanas",
      },
      {
        name: "Blefaroplastia",
        description: "Cirurgia das pálpebras",
        details: "Correção de bolsas e excesso de pele ao redor dos olhos.",
        recovery: "Recuperação de 10-14 dias",
      },
    ],
  },
  {
    category: "Mamas",
    items: [
      {
        name: "Mamoplastia de Aumento",
        description: "Aumento mamário com próteses",
        details: "Seleção personalizada de implantes para resultado harmonioso.",
        recovery: "Recuperação de 2-3 semanas",
      },
      {
        name: "Mamoplastia Redutora",
        description: "Redução e modelagem das mamas",
        details: "Técnicas que preservam função e sensibilidade.",
        recovery: "Recuperação de 3-4 semanas",
      },
      {
        name: "Mastopexia",
        description: "Elevação e rejuvenescimento mamário",
        details: "Reposicionamento para contorno natural e jovial.",
        recovery: "Recuperação de 2-3 semanas",
      },
    ],
  },
  {
    category: "Corpo",
    items: [
      {
        name: "Lipoaspiração",
        description: "Remodelagem de contornos corporais",
        details: "Tecnologia de ponta para resultados precisos e seguros.",
        recovery: "Recuperação de 2-3 semanas",
      },
      {
        name: "Abdominoplastia",
        description: "Reconstrução da parede abdominal",
        details: "Correção de músculos e excesso de pele.",
        recovery: "Recuperação de 4-6 semanas",
      },
      {
        name: "Body Contouring",
        description: "Remodelagem corporal completa",
        details: "Combinação de técnicas para transformação harmônica.",
        recovery: "Recuperação variável conforme procedimentos",
      },
    ],
  },
  {
    category: "Reconstrutiva",
    items: [
      {
        name: "Reconstrução Mamária",
        description: "Reconstrução pós-mastectomia",
        details: "Técnicas avançadas para restauração da autoimagem.",
        recovery: "Recuperação variável",
      },
      {
        name: "Cirurgias Reparadoras",
        description: "Correção de sequelas e deformidades",
        details: "Abordagem funcional e estética.",
        recovery: "Recuperação variável conforme caso",
      },
    ],
  },
]

export default function ProcedimentosPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [selectedProcedure, setSelectedProcedure] = useState<any>(null)

  const categories = ["Todos", ...procedures.map((p) => p.category)]

  const filteredProcedures =
    selectedCategory === "Todos"
      ? procedures.flatMap((cat) => cat.items.map((item) => ({ ...item, category: cat.category })))
      : procedures
          .find((p) => p.category === selectedCategory)
          ?.items.map((item) => ({ ...item, category: selectedCategory })) || []

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-7xl text-foreground mb-6 leading-[1.1]">Procedimentos</h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Especialidades cuidadosamente selecionadas para oferecer resultados excepcionais com segurança e precisão
              técnica.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-y border-border/50 bg-card sticky top-20 lg:top-24 z-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 text-sm tracking-wide whitespace-nowrap transition-all duration-300 border ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Procedures Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProcedures.map((proc, i) => (
              <button
                key={i}
                onClick={() => setSelectedProcedure(proc)}
                className="group text-left border border-border/50 p-8 hover:border-primary/30 transition-all duration-300 bg-card hover:bg-background"
              >
                <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3">{proc.category}</div>
                <h3 className="font-serif text-2xl mb-3 text-foreground group-hover:text-primary transition-colors">
                  {proc.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{proc.description}</p>
                <div className="flex items-center text-sm text-primary group-hover:translate-x-1 transition-transform">
                  Saiba mais <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Procedure Modal */}
      {selectedProcedure && (
        <div
          className="fixed inset-0 bg-foreground/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProcedure(null)}
        >
          <div
            className="bg-background max-w-2xl w-full p-8 lg:p-12 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-3">
              {selectedProcedure.category}
            </div>
            <h2 className="font-serif text-4xl text-foreground mb-6">{selectedProcedure.name}</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Descrição</h3>
                <p className="text-base text-foreground leading-relaxed">{selectedProcedure.details}</p>
              </div>
              <div>
                <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Recuperação</h3>
                <p className="text-base text-foreground leading-relaxed">{selectedProcedure.recovery}</p>
              </div>
              <div className="pt-6 border-t border-border/50">
                <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-3">Perguntas Frequentes</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium text-foreground mb-1">Como é a anestesia?</p>
                    <p className="text-muted-foreground leading-relaxed">
                      A anestesia é definida conforme o procedimento, sempre com equipe especializada.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1">Quando posso retornar às atividades?</p>
                    <p className="text-muted-foreground leading-relaxed">
                      O retorno varia conforme o procedimento e será orientado individualmente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-4">
              <Link
                href="/concierge"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20"
              >
                Agendar Consulta
              </Link>
              <button
                onClick={() => setSelectedProcedure(null)}
                className="inline-flex items-center justify-center px-6 py-3 border border-border hover:bg-muted transition-all duration-300"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">Agende sua Avaliação</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Cada procedimento requer avaliação individualizada para garantir segurança e resultados ideais.
            </p>
            <Link
              href="/concierge"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20 group"
            >
              <span className="tracking-wide">Contato Concierge</span>
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
