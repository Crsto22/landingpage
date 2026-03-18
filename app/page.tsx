import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Services } from "@/components/landing/services"
import { Benefits } from "@/components/landing/benefits"
import { Projects } from "@/components/landing/projects"
import { Process } from "@/components/landing/process"
import { Testimonials } from "@/components/landing/testimonials"
import { ContactForm } from "@/components/landing/contact-form"
import { Footer } from "@/components/landing/footer"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Projects />
        <Process />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
