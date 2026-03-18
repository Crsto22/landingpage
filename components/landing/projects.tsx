"use client"

import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useCarouselAutoplay } from "@/hooks/use-carousel-autoplay"

const projects = [
  {
    title: "Sistema POS Retail",
    category: "Punto de Venta",
    imageSrc: "/img/sistemas%20(1).png",
    description: "Sistema completo de punto de venta para cadena de tiendas retail con gestión de inventario multi-sucursal, reportes en tiempo real y facturación electrónica integrada.",
    features: ["Multi-sucursal", "Inventario en tiempo real", "Facturación SUNAT", "Reportes avanzados"],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Facturador Electrónico Pro",
    category: "Facturación SUNAT",
    imageSrc: "/img/sistemas%20(2).png",
    description: "Plataforma de facturación electrónica con integración directa a SUNAT. Emisión masiva de comprobantes, gestión de clientes y dashboard analítico.",
    features: ["Integración SUNAT", "Emisión masiva", "Dashboard analítico", "API REST"],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    title: "ERP Empresarial",
    category: "Gestión Integral",
    imageSrc: "/img/sistemas%20(3).png",
    description: "Sistema de gestión empresarial completo para empresa de distribución. Módulos de ventas, compras, almacén, contabilidad y recursos humanos integrados.",
    features: ["Módulos integrados", "Contabilidad", "RRHH", "Personalizable"],
    gradient: "from-violet-500/20 to-purple-500/20",
  },
]

export function Projects() {
  const carouselProjects = [...projects, ...projects]
  const { setApi, startAutoplay, stopAutoplay } = useCarouselAutoplay(4800)

  return (
    <section id="proyectos" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/10 to-background" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            Portafolio
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Trabajos Realizados
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Conoce algunos de los proyectos que hemos desarrollado para empresas como la tuya.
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
            {carouselProjects.map((project, index) => (
              <CarouselItem
                key={`${project.title}-${index}`}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/50">
                  <div className={`relative h-48 bg-linear-to-br ${project.gradient} p-6`}>
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="relative h-full overflow-hidden rounded-lg border border-border/50 bg-card/90 shadow-lg">
                      <Image
                        src={project.imageSrc}
                        alt={project.title}
                        fill
                        className="bg-background/90 object-contain p-2"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </div>

                  <div className="flex h-[calc(100%-12rem)] flex-col p-6">
                    <div className="mb-2 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {project.category}
                    </div>

                    <h3 className="mb-2 text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>

                    <p className="mb-4 flex-1 text-sm text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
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
