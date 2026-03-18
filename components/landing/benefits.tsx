import { BarChart3, Clock, Shield, Layers, Headphones, CheckCircle } from "lucide-react"

const benefits = [
  {
    icon: BarChart3,
    title: "Control Total de tu Negocio",
    description: "Visualiza métricas clave, genera reportes detallados y toma decisiones informadas basadas en datos reales.",
  },
  {
    icon: Clock,
    title: "Ahorro de Tiempo",
    description: "Automatiza tareas repetitivas y reduce drásticamente los errores manuales. Optimiza cada minuto de tu operación.",
  },
  {
    icon: Shield,
    title: "Cumplimiento Normativo",
    description: "Nuestros sistemas cumplen con todas las regulaciones de SUNAT. Factura con tranquilidad y sin preocupaciones.",
  },
  {
    icon: Layers,
    title: "Escalabilidad",
    description: "Soluciones que crecen contigo. Desde pequeños negocios hasta grandes empresas, nos adaptamos a tu ritmo.",
  },
  {
    icon: Headphones,
    title: "Soporte Continuo",
    description: "Equipo técnico disponible para resolver tus dudas y mantener tus sistemas funcionando de manera óptima.",
  },
  {
    icon: CheckCircle,
    title: "Personalización Total",
    description: "Cada negocio es único. Desarrollamos soluciones a medida que se ajustan perfectamente a tus procesos.",
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-primary">
              Por qué Elegirnos
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              El valor que aportamos a tu empresa
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              No vendemos software, entregamos soluciones que generan resultados tangibles. 
              Nuestro compromiso es tu éxito empresarial.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Incremento de productividad</p>
                    <p className="text-4xl font-bold text-foreground">+85%</p>
                  </div>
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent opacity-20" />
                </div>
                
                <div className="space-y-4">
                  {[
                    { label: "Reducción de errores", value: 95 },
                    { label: "Tiempo ahorrado", value: 80 },
                    { label: "Satisfacción del cliente", value: 98 },
                    { label: "ROI promedio", value: 250 },
                  ].map((stat, index) => (
                    <div key={index}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-muted-foreground">{stat.label}</span>
                        <span className="font-medium text-foreground">{stat.value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-secondary">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${Math.min(stat.value, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
