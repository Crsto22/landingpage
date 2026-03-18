import { Search, Code2, Rocket, HeartHandshake } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Analizamos tu Negocio",
    description: "Comprendemos a fondo tus procesos, necesidades y objetivos para diseñar la solución perfecta.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Desarrollamos tu Solución",
    description: "Nuestro equipo de expertos construye tu sistema con las mejores tecnologías y prácticas del mercado.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Implementamos y Capacitamos",
    description: "Instalamos tu sistema y entrenamos a tu equipo para que aprovechen al máximo cada funcionalidad.",
  },
  {
    icon: HeartHandshake,
    number: "04",
    title: "Soporte Continuo",
    description: "Te acompañamos después del lanzamiento con soporte técnico, actualizaciones y mejoras constantes.",
  },
]

export function Process() {
  return (
    <section id="proceso" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            Metodología
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Cómo Trabajamos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Un proceso claro y eficiente para llevar tu proyecto desde la idea hasta la implementación exitosa.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary via-primary/50 to-transparent lg:block" />

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex gap-6 ${index % 2 === 1 ? "lg:flex-row-reverse lg:text-right" : ""}`}
              >
                {/* Step circle on the line (desktop) */}
                <div className="absolute left-1/2 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-primary bg-background lg:block" />

                <div className={`flex-1 ${index % 2 === 1 ? "lg:pr-16" : "lg:pl-16"}`}>
                  <div className={`flex items-start gap-4 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                      <step.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                      <h3 className="mt-1 text-xl font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
