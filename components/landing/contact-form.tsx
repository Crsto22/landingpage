"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { ArrowRight, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const whatsappNumber = "51999999999"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(form)
    const fields = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    }

    const message = [
      "Hola TechSolutions, quiero informacion sobre sus servicios.",
      `Nombre: ${fields.name}`,
      fields.company ? `Empresa: ${fields.company}` : "",
      `Correo: ${fields.email}`,
      fields.phone ? `Telefono: ${fields.phone}` : "",
      "",
      "Necesidad:",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n")

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank", "noopener,noreferrer")
    form.reset()

    window.setTimeout(() => {
      setIsSubmitting(false)
    }, 600)
  }

  return (
    <section id="contacto" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto  max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            ¿Listo para llevar tu empresa al siguiente nivel con un sistema moderno?
          </h2>
        </div>

        <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 blur-2xl" />

        <div className="relative overflow-hidden  sm:p-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-foreground">
                Nombre completo
                <Input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre"
                  className="h-12 rounded-xl border-border/80 bg-background/40 px-4"
                />
              </label>

              <label className="space-y-2 text-sm font-medium text-foreground">
                Empresa
                <Input
                  name="company"
                  autoComplete="organization"
                  placeholder="Nombre de tu empresa"
                  className="h-12 rounded-xl border-border/80 bg-background/40 px-4"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-foreground">
                Correo corporativo
                <Input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="tu@empresa.com"
                  className="h-12 rounded-xl border-border/80 bg-background/40 px-4"
                />
              </label>

              <label className="space-y-2 text-sm font-medium text-foreground">
                Telefono
                <Input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+51 999 999 999"
                  className="h-12 rounded-xl border-border/80 bg-background/40 px-4"
                />
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium text-foreground">
              Cuentanos que necesitas
              <Textarea
                name="message"
                required
                rows={5}
                placeholder="Ejemplo: necesito un sistema POS, facturacion electronica o una plataforma web personalizada."
                className="min-h-36 rounded-2xl border-border/80 bg-background/40 px-4 py-3"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row mt-4">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="h-12 flex-1 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20 hover:scale-[1.01] hover:opacity-90"
              >
                {isSubmitting ? "Abriendo WhatsApp..." : "Enviar por WhatsApp"}
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
