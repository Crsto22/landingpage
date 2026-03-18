import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0B1430] via-[#0A1A40] to-[#070D21] pt-16 min-h-screen min-h-[100svh]">
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/placeholder.jpg"
      >
        <source src="/videos/video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[#050A1D]/70" />
      <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(86, 139, 255, 0.35), transparent 40%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.25), transparent 45%)" }} />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-7xl flex-col px-6 sm:px-10 lg:px-16">
        <div className="flex w-full justify-center pt-8 sm:pt-10">
          <p className="text-center text-sm font-semibold tracking-[0.35em] text-white/80 sm:text-base">
            TECHSOLUTIONS
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center pb-10 text-center sm:pb-12">
          <h1 className="max-w-5xl text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Soluciones digitales que hacen{" "}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#a5b4fc] bg-clip-text text-transparent">
              crecer tu negocio
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
            Transformamos tu empresa con sistemas web, facturación electrónica SUNAT, sistemas POS e integraciones tecnológicas que impulsan tu productividad y competitividad.
          </p>

          <div className="mt-10 flex w-full max-w-xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild className="w-full rounded-full bg-accent px-10 py-6 text-base font-semibold text-accent-foreground hover:opacity-90 sm:w-auto">
              <Link href="#contacto">Solicitar Demo →</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full rounded-full border-2 border-white px-10 py-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto">
              <Link href="#proyectos">Ver Proyectos →</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
