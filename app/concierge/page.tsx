"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Phone, Mail, MapPin, Clock, CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"

type TimeSlot = {
  time: string
  available: boolean
}

type ScheduleData = {
  date: Date | null
  time: string | null
}

export default function ConciergePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  })

  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])

  useEffect(() => {
    if (!selectedDate) {
      setTimeSlots([])
      return
    }

    const fetchSlots = async () => {
      setLoadingSlots(true)
      try {
        // Formata a data para YYYY-MM-DD para evitar problemas de fuso horário
        const offset = selectedDate.getTimezoneOffset()
        const date = new Date(selectedDate.getTime() - (offset * 60 * 1000))
        const dateStr = date.toISOString().split('T')[0]

        const res = await fetch(`/api/calendar?date=${dateStr}`)
        if (res.ok) {
          const data = await res.json()
          setTimeSlots(data.slots || [])
        } else {
          console.error("Failed to fetch slots")
          setTimeSlots([])
        }
      } catch (error) {
        console.error(error)
        setTimeSlots([])
      } finally {
        setLoadingSlots(false)
      }
    }

    fetchSlots()
  }, [selectedDate])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const isDateDisabled = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const isSameDay = (date1: Date | null, date2: Date) => {
    if (!date1) return false
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    )
  }

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const handleDateSelect = (date: Date) => {
    if (isDateDisabled(date)) return
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth)
  const monthName = currentMonth.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedDate || !selectedTime) {
      toast({
        variant: "destructive",
        title: "Erro no agendamento",
        description: "Por favor, selecione uma data e horário para o agendamento.",
      })
      return
    }

    setIsSubmitting(true)
    setFormErrors({})

    try {
      // Formata a data para YYYY-MM-DD
      const offset = selectedDate.getTimezoneOffset()
      const date = new Date(selectedDate.getTime() - (offset * 60 * 1000))
      const dateStr = date.toISOString().split('T')[0]

      const res = await fetch("/api/calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          date: dateStr,
          time: selectedTime,
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        toast({
          title: "Solicitação enviada!",
          description: "Entraremos em contato em breve para confirmar seu agendamento.",
        })
        setFormData({
          name: "",
          email: "",
          phone: "",
          interest: "",
          message: "",
        })
        setSelectedDate(null)
        setSelectedTime(null)
      } else {
        toast({
          variant: "destructive",
          title: "Erro ao enviar",
          description: data.error || "Ocorreu um erro inesperado.",
        })
      }
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Erro de conexão",
        description: "Não foi possível conectar ao servidor.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-5xl lg:text-7xl text-foreground mb-6 leading-[1.1]">Contato Concierge</h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Nossa equipe está pronta para atendê-lo com discrição e excelência. Agende uma avaliação em horário
              exclusivo.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Form */}
            <div>
              <div className="mb-12">
                <h2 className="font-serif text-3xl text-foreground mb-2">Agende sua Consulta</h2>
                <p className="text-sm text-muted-foreground mb-8">Selecione a data e horário de sua preferência</p>

                {/* Calendar */}
                <div className="border border-border bg-card p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <button
                      onClick={handlePreviousMonth}
                      className="p-2 hover:bg-background transition-colors"
                      aria-label="Mês anterior"
                    >
                      <ChevronLeft className="h-5 w-5 text-foreground" />
                    </button>
                    <h3 className="text-sm tracking-[0.1em] uppercase text-foreground font-medium">{monthName}</h3>
                    <button
                      onClick={handleNextMonth}
                      className="p-2 hover:bg-background transition-colors"
                      aria-label="Próximo mês"
                    >
                      <ChevronRight className="h-5 w-5 text-foreground" />
                    </button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-2">
                    {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                      <div key={day} className="text-center text-xs text-muted-foreground font-medium py-2">
                        {day}
                      </div>
                    ))}

                    {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                      <div key={`empty-${index}`} />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, index) => {
                      const day = index + 1
                      const date = new Date(year, month, day)
                      const disabled = isDateDisabled(date)
                      const selected = isSameDay(selectedDate, date)
                      const dayOfWeek = date.getDay()
                      const isSaturday = dayOfWeek === 6
                      const isSunday = dayOfWeek === 0

                      return (
                        <button
                          key={day}
                          onClick={() => handleDateSelect(date)}
                          disabled={disabled || isSunday}
                          className={`
                            aspect-square flex items-center justify-center text-sm transition-colors
                            ${disabled || isSunday
                              ? "text-muted-foreground/30 cursor-not-allowed"
                              : isSaturday
                                ? "text-muted-foreground/50 cursor-not-allowed"
                                : "hover:bg-primary/10 cursor-pointer"
                            }
                            ${selected ? "bg-primary text-primary-foreground" : ""}
                          `}
                        >
                          {day}
                        </button>
                      )
                    })}
                  </div>

                  <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                    Sábados disponíveis apenas sob agendamento especial. Entre em contato via WhatsApp.
                  </p>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div className="border border-border bg-card p-6">
                    <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-4">
                      Horários Disponíveis -{" "}
                      {selectedDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })}
                    </h3>

                    {loadingSlots ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      </div>
                    ) : timeSlots.length > 0 ? (
                      <div className="grid grid-cols-4 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => handleTimeSelect(slot.time)}
                            disabled={!slot.available}
                            className={`
                              py-3 text-sm transition-colors border
                              ${!slot.available
                                ? "border-border/50 text-muted-foreground/30 cursor-not-allowed"
                                : selectedTime === slot.time
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border hover:border-primary hover:bg-primary/5"
                              }
                            `}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center py-8 text-muted-foreground">
                        Nenhum horário disponível para esta data.
                      </p>
                    )}
                  </div>
                )}

                {/* Appointment Summary */}
                {selectedDate && selectedTime && (
                  <div className="mt-6 border-l-2 border-primary bg-primary/5 p-4">
                    <div className="flex items-start gap-3">
                      <CalendarIcon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">Agendamento Selecionado</h4>
                        <p className="text-sm text-muted-foreground">
                          {selectedDate.toLocaleDateString("pt-BR", {
                            weekday: "long",
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          })}{" "}
                          às {selectedTime}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Tipo: Avaliação (30 minutos)</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <h2 className="font-serif text-3xl text-foreground mb-8">Solicite uma Avaliação</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 bg-background border focus:border-primary focus:outline-none transition-colors text-foreground ${formErrors.name ? "border-destructive" : "border-border"
                      }`}
                  />
                  {formErrors.name && <p className="text-destructive text-xs mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 bg-background border focus:border-primary focus:outline-none transition-colors text-foreground ${formErrors.email ? "border-destructive" : "border-border"
                      }`}
                  />
                  {formErrors.email && <p className="text-destructive text-xs mt-1">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">
                    Telefone (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 bg-background border focus:border-primary focus:outline-none transition-colors text-foreground ${formErrors.phone ? "border-destructive" : "border-border"
                      }`}
                  />
                  {formErrors.phone && <p className="text-destructive text-xs mt-1">{formErrors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">
                    Interesse Principal
                  </label>
                  <select
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className={`w-full px-4 py-3 bg-background border focus:border-primary focus:outline-none transition-colors text-foreground ${formErrors.interest ? "border-destructive" : "border-border"
                      }`}
                  >
                    <option value="">Selecione</option>
                    <option value="face">Procedimentos Faciais</option>
                    <option value="mama">Procedimentos de Mama</option>
                    <option value="corpo">Contorno Corporal</option>
                    <option value="outros">Outros</option>
                  </select>
                  {formErrors.interest && (
                    <p className="text-destructive text-xs mt-1">{formErrors.interest}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm tracking-[0.1em] uppercase text-muted-foreground mb-2">
                    Mensagem (Opcional)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 bg-background border focus:border-primary focus:outline-none transition-colors text-foreground resize-none ${formErrors.message ? "border-destructive" : "border-border"
                      }`}
                  />
                  {formErrors.message && (
                    <p className="text-destructive text-xs mt-1">{formErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 border border-primary/20 tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
                </button>

                {/* Contact Info */}
                <div className="lg:pt-16">
                  <div className="space-y-8 mb-12">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 flex items-center justify-center border border-border/50 bg-card flex-shrink-0">
                        <Phone className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-1">
                          WhatsApp Concierge
                        </h3>
                        <a
                          href="https://wa.me/5511999999999"
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          +55 11 9999-9999
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 flex items-center justify-center border border-border/50 bg-card flex-shrink-0">
                        <Mail className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-1">E-mail</h3>
                        <a
                          href="mailto:contato@draelenamarques.com"
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          contato@draelenamarques.com
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 flex items-center justify-center border border-border/50 bg-card flex-shrink-0">
                        <MapPin className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-1">Localização</h3>
                        <p className="text-foreground">
                          Jardim Europa
                          <br />
                          São Paulo, SP
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">*Endereço completo fornecido no agendamento</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 flex items-center justify-center border border-border/50 bg-card flex-shrink-0">
                        <Clock className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-sm tracking-[0.1em] uppercase text-muted-foreground mb-1">Horário</h3>
                        <p className="text-foreground">
                          Segunda a Sexta: 9h às 18h
                          <br />
                          Sábado: Sob agendamento
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-l border-border/50 pl-6 py-6 bg-card">
                    <h3 className="font-serif text-xl text-foreground mb-3">Privacidade e Discrição</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Todos os contatos e consultas são realizados com protocolos rigorosos de confidencialidade. Entrada
                      privativa disponível mediante solicitação.
                    </p>
                  </div>
                </div>
            </div>
          </div>
      </section>

      {/* Image */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="h-[400px] lg:h-[600px] relative overflow-hidden">
            <img
              src="/luxury-medical-clinic-exterior-boutique-entrance.jpg"
              alt="Clínica"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
