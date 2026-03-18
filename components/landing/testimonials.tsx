"use client"

import { Quote, Star } from "lucide-react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useCarouselAutoplay } from "@/hooks/use-carousel-autoplay"

const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "Gerente General",
    company: "Distribuidora Lima Norte",
    content: "Desde que implementamos el sistema de facturación electrónica, redujimos nuestros errores en un 90%. El soporte técnico es excepcional y siempre están disponibles cuando los necesitamos.",
    rating: 5,
  },
  {
    name: "María Fernández",
    role: "Directora de Operaciones",
    company: "Cadena Retail Express",
    content: "El sistema POS transformó completamente nuestra operación. Ahora tenemos control en tiempo real de todas nuestras sucursales y la toma de decisiones es mucho más rápida y precisa.",
    rating: 5,
  },
  {
    name: "Roberto Sánchez",
    role: "CEO",
    company: "Grupo Industrial Pacífico",
    content: "Buscábamos un ERP que se adaptara a nuestros procesos únicos. TechSolutions entendió perfectamente nuestras necesidades y entregó una solución que superó nuestras expectativas.",
    rating: 5,
  },
]

export function Testimonials() {
  const carouselTestimonials = [...testimonials, ...testimonials]
  const { setApi, startAutoplay, stopAutoplay } = useCarouselAutoplay(5000)

  return (
    <section id="testimonios" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            Testimonios
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Empresas que confían en nosotros y han transformado su operación con nuestras soluciones.
          </p>
        </div>

        <Carousel
          opts={{ align: "start", loop: true }}
          setApi={setApi}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplay}
          onFocusCapture={stopAutoplay}
          onBlurCapture={startAutoplay}
          className="mt-16"
        >
          <CarouselContent>
            {carouselTestimonials.map((testimonial, index) => (
              <CarouselItem
                key={`${testimonial.name}-${index}`}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/40 hover:bg-card/90">
                  <Quote className="absolute -right-4 -top-4 h-24 w-24 text-primary/5" />

                  <div className="relative flex h-full flex-col">
                    <div className="mb-4 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>

                    <p className="mb-6 flex-1 text-muted-foreground">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                        <span className="text-lg font-semibold text-primary-foreground">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious className="static left-auto top-auto size-11 translate-y-0 border-border bg-card text-foreground hover:bg-secondary" />
            <CarouselNext className="static right-auto top-auto size-11 translate-y-0 border-border bg-card text-foreground hover:bg-secondary" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
