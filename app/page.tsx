import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Shield, Sparkles, UserCheck, Phone } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="max-w-2xl">
              <h1 className="font-serif text-5xl lg:text-7xl text-foreground mb-6 leading-[1.1] text-balance">
                Precisão estética.
                <br />
                Harmonia.
                <br />
                Discrição.
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                Abordagem personalizada com protocolos rigorosos de segurança e excelência em cada etapa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/concierge"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20 group"
                >
                  <span className="tracking-wide">Agendamento Concierge</span>
                  <ArrowRight
                    className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform"
                    strokeWidth={1.5}
                  />
                </Link>
                <Link
                  href="/procedimentos"
                  className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-all duration-300 border border-border"
                >
                  <span className="tracking-wide">Especialidades</span>
                </Link>
              </div>
              <div className="mt-12 pt-8 border-t border-border/50">
                <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">Credenciais</p>
                <p className="text-sm text-muted-foreground">CRM/SP 000000 • RQE 00000 • SBCP • ISAPS</p>
              </div>
            </div>
            <div className="relative h-[500px] lg:h-[600px]">
              <img src="/elegant-professional-doctor-portrait-soft-lighting.jpg" alt="Dra. Elena Marques" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Concierge Experience */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">Experiência Concierge</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Atendimento dedicado em ambiente reservado, com protocolos personalizados para cada cliente.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border/50 bg-background">
                <Shield className="h-8 w-8 text-primary" strokeWidth={1} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-foreground">Atendimento Reservado</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Consultórios privativos com entrada discreta e horários exclusivos.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border/50 bg-background">
                <Sparkles className="h-8 w-8 text-primary" strokeWidth={1} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-foreground">Jornada Sob Medida</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Planejamento cirúrgico individualizado com tecnologia de ponta.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border/50 bg-background">
                <UserCheck className="h-8 w-8 text-primary" strokeWidth={1} />
              </div>
              <h3 className="font-serif text-xl mb-3 text-foreground">Acompanhamento Premium</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Suporte contínuo durante todo o processo de recuperação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">Especialidades</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Face", desc: "Rinoplastia, lifting facial, blefaroplastia" },
              { title: "Mamas", desc: "Mamoplastia, próteses, mastopexia" },
              { title: "Corpo", desc: "Lipoaspiração, abdominoplastia, contorno corporal" },
              { title: "Reconstrutiva", desc: "Procedimentos reparadores e funcionais" },
            ].map((item, i) => (
              <Link
                href="/procedimentos"
                key={i}
                className="group border border-border/50 p-8 hover:border-primary/30 transition-all duration-300 bg-card hover:bg-background"
              >
                <h3 className="font-serif text-2xl mb-3 text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filosofia */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-8 text-center">Filosofia Estética</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-8">
              Nossa abordagem prioriza resultados naturais, harmônicos e imperceptíveis, respeitando as características
              únicas de cada paciente. Acreditamos que a verdadeira excelência em cirurgia plástica reside na capacidade
              de realçar a beleza natural sem artificialidade, sempre com segurança e ética.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed text-center italic">
              "A cirurgia plástica ideal é aquela que ninguém percebe que foi feita."
            </p>
          </div>
        </div>
      </section>

      {/* A Médica */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative h-[600px] lg:h-[700px] order-2 lg:order-1">
              <img src="/professional-female-surgeon-elegant-portrait-medic.jpg" alt="Dra. Elena Marques" className="w-full h-full object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-8">A Médica</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Dra. Elena Marques é cirurgiã plástica com formação internacional e mais de 15 anos de experiência em
                cirurgias estéticas e reconstrutivas de alta complexidade.
              </p>
              <div className="space-y-6 border-l border-border/50 pl-6">
                <div>
                  <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Formação</h3>
                  <p className="text-sm text-foreground">Faculdade de Medicina da Universidade de São Paulo (USP)</p>
                </div>
                <div>
                  <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Residência</h3>
                  <p className="text-sm text-foreground">Cirurgia Plástica • Hospital das Clínicas FMUSP</p>
                </div>
                <div>
                  <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Fellowship</h3>
                  <p className="text-sm text-foreground">Manhattan Eye, Ear & Throat Hospital • Nova York</p>
                </div>
                <div>
                  <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">Sociedades</h3>
                  <p className="text-sm text-foreground">SBCP • ISAPS • ASPS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A Clínica */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">A Clínica</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ambiente projetado para oferecer conforto, privacidade e tecnologia de ponta em cada detalhe.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-[400px] lg:h-[500px] relative overflow-hidden">
              <img
                src="/luxury-medical-clinic-interior-modern-minimalist.jpg"
                alt="Recepção"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="h-[400px] lg:h-[500px] relative overflow-hidden">
              <img
                src="/elegant-medical-consultation-room-premium-interior.jpg"
                alt="Consultório"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Privacidade */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="h-12 w-12 mx-auto mb-6 text-primary" strokeWidth={1} />
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">Privacidade Absoluta</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Protocolos rigorosos de confidencialidade em todas as etapas da experiência. Entrada privativa, horários
              exclusivos e equipe treinada para garantir discrição total aos nossos pacientes.
            </p>
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-16 text-center">Depoimentos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  text: "Profissionalismo impecável e resultado além das expectativas. A discrição e o cuidado em cada detalhe fazem toda diferença.",
                  initials: "M.S.",
                },
                {
                  text: "Experiência excepcional do início ao fim. A Dra. Elena tem um olhar único para harmonia e naturalidade.",
                  initials: "R.L.",
                },
                {
                  text: "Atendimento personalizado e ambiente acolhedor. Senti-me segura e bem cuidada em todo o processo.",
                  initials: "A.C.",
                },
                { text: "Resultados naturais e exatamente como imaginei. Recomendo sem hesitar.", initials: "P.M." },
              ].map((item, i) => (
                <div key={i} className="border border-border/50 p-8 bg-background">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">"{item.text}"</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-foreground">— {item.initials}</p>
                </div>
              ))}
            </div>
            <div className="mt-16 pt-12 border-t border-border/50">
              <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-6 text-center">
                Reconhecimento e Mídia
              </p>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
                <div className="text-xs tracking-wider">VOGUE</div>
                <div className="text-xs tracking-wider">FORBES</div>
                <div className="text-xs tracking-wider">MARIE CLAIRE</div>
                <div className="text-xs tracking-wider">GLAMOUR</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-6">Casos Clínicos Ilustrativos</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Os resultados apresentados são individuais. Cada caso requer avaliação criteriosa e personalizada. As
              imagens são meramente ilustrativas e não constituem garantia de resultado.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square relative overflow-hidden bg-muted">
                <img
                  src={`/medical-before-after-result-.jpg?height=400&width=400&query=medical+before+after+result+${i}`}
                  alt={`Caso clínico ${i}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl lg:text-5xl mb-6">Solicite uma Avaliação Reservada</h2>
            <p className="text-lg mb-12 opacity-90 leading-relaxed">
              Entre em contato com nossa equipe Concierge para agendar uma consulta em horário exclusivo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/concierge"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all duration-300"
              >
                <span className="tracking-wide">Formulário de Contato</span>
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 border border-primary-foreground/30 hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <Phone className="mr-2 h-4 w-4" strokeWidth={1.5} />
                <span className="tracking-wide">WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
