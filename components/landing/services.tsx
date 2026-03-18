import Image from "next/image"

const services = [
  {
    iconSrc: "/icons/1.svg",
    title: "Facturación Electrónica",
    description: "Integración completa con SUNAT. Emite facturas, boletas, notas de crédito y débito cumpliendo todas las normativas vigentes.",
  },
  {
    iconSrc: "/icons/2.svg",
    title: "Sistemas POS",
    description: "Control total de ventas, inventario y reportes en tiempo real. Optimiza la gestión de tu punto de venta con tecnología de vanguardia.",
  },
  {
    iconSrc: "/icons/3.svg",
    title: "Desarrollo Web a Medida",
    description: "Sistemas web personalizados que se adaptan a las necesidades específicas de tu negocio. Escalables, seguros y de alto rendimiento.",
  },
  {
    iconSrc: "/icons/4.svg",
    title: "Automatización de Procesos",
    description: "Elimina tareas repetitivas y reduce errores. Automatizamos tus procesos para que te enfoques en lo que realmente importa.",
  },
  {
    iconSrc: "/icons/5.svg",
    title: "Integraciones Tecnológicas",
    description: "Conectamos tus sistemas existentes con APIs y plataformas empresariales. Centraliza tu información y mejora la eficiencia.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            Nuestros Servicios
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Soluciones integrales para tu empresa
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Desarrollamos herramientas tecnológicas que transforman la manera en que operas tu negocio.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:bg-card/80"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
              
              <div className="relative flex items-start gap-5">
                <div className="shrink-0 pt-1">
                  <Image
                    src={service.iconSrc}
                    alt={service.title}
                    width={56}
                    height={56}
                    className="h-14 w-14 object-contain"
                  />
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
