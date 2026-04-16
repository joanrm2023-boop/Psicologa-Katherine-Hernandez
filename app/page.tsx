import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimateIn } from "@/components/animate-in";
import {
  Video,
  Heart,
  Brain,
  Users,
  MessageCircle,
  MapPin,
  AtSign,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-primary/15 flex items-center justify-center">
            <span className="text-base font-bold text-primary leading-none">Ψ</span>
          </div>
          <span className="font-semibold text-foreground tracking-tight">
            Katherine Hernández
          </span>
        </div>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#sobre-mi" className="hover:text-foreground transition-colors">
            Sobre mí
          </a>
          <a href="#como-trabajo" className="hover:text-foreground transition-colors">
            ¿Cómo trabajo?
          </a>
          <a href="#servicios" className="hover:text-foreground transition-colors">
            Servicios
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            Preguntas frecuentes
          </a>
          <a href="#contacto" className="hover:text-foreground transition-colors">
            Contacto
          </a>
        </nav>

        <a href="#contacto">
          <Button
            size="sm"
            className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-5 hidden sm:inline-flex cursor-pointer"
          >
            Agendar consulta
          </Button>
        </a>
      </div>
    </header>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-16 size-72 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:py-28">
        {/* Text */}
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left md:flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-medium text-primary">
            <Video className="size-3.5" />
            Consultas 100% virtuales 
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            Un espacio seguro{" "}
            <span className="text-primary">para conocerte</span> y crecer
          </h1>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Soy Katherine, psicóloga clínica. Te acompaño en un proceso
            terapéutico cercano, respetuoso y a tu ritmo — desde donde estés en
            Colombia o el exterior.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contacto">
              <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-7 h-11 gap-2 cursor-pointer">
                Quiero iniciar
                <ArrowRight className="size-4" />
              </Button>
            </a>
            <a href="#sobre-mi">
              <Button
                variant="outline"
                className="rounded-full px-7 h-11 cursor-pointer"
              >
                Conoce más
              </Button>
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative md:flex-1 flex justify-center">
          <div className="relative size-72 sm:size-80 md:size-96 rounded-3xl overflow-hidden border border-border">
            <Image
              src="/Kethe1.PNG"
              alt="Katherine Hernández, psicóloga clínica"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-card border border-border shadow-sm px-4 py-3 flex items-center gap-2">
            <Heart className="size-4 text-primary" />
            <span className="text-xs font-medium text-foreground">
              +2 años acompañando procesos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sobre mí ───────────────────────────────────────────────────────────────────
function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-card border-y border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 md:flex-row">
        {/* Photo placeholder */}
        <div className="relative shrink-0">
          <div className="relative size-64 rounded-3xl overflow-hidden border border-border">
            <Image
              src="/Kathe.PNG"
              alt="Katherine Hernández"
              fill
              className="object-cover"
            />
          </div>
          {/* Decorative dots */}
          <div className="absolute -bottom-4 -right-4 grid grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="size-1.5 rounded-full bg-primary/30" />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Sobre mí
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Hola, soy Katherine
          </h2>
          <p className="text-muted-foreground leading-7">
            Soy profesional en psicología con diplomado en psicología clínica y
            más de dos años acompañando a personas en su proceso de bienestar
            emocional. Mi enfoque es cercano, sin juicios y adaptado a lo que
            cada persona necesita en su momento.
          </p>
          <p className="text-muted-foreground leading-7">
            Creo que pedir ayuda es un acto de valentía, no de debilidad. En
            nuestro espacio podrás explorar lo que sientes, entender patrones
            que te pesan y construir herramientas reales para tu vida cotidiana.
            Todo desde la comodidad de tu hogar, a través de videollamada.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {["Psicología Clínica", "Atención virtual", "Colombia y exterior"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Cómo trabajo ───────────────────────────────────────────────────────────────
function ComoTrabajo() {
  const steps = [
    {
      num: "01",
      title: "Escríbeme",
      description:
        "Llena el formulario con tus datos y cuéntame un poco sobre lo que estás viviendo. No hay respuestas correctas.",
    },
    {
      num: "02",
      title: "Hablamos",
      description:
        "Me pongo en contacto contigo para coordinar una primera sesión de exploración sin compromiso.",
    },
    {
      num: "03",
      title: "Comenzamos",
      description:
        "Diseñamos juntos un proceso terapéutico a tu medida, a través de un espacio virtual desde donde estés.",
    },
  ];

  return (
    <section id="como-trabajo" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center gap-3 text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Proceso
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            ¿Cómo funciona?
          </h2>
          <p className="max-w-md text-muted-foreground">
            Dar el primer paso es lo más difícil. El resto lo hacemos juntos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="text-4xl font-bold text-primary/20">
                {step.num}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {step.description}
              </p>
              {/* Connector arrow (desktop only) */}
              {idx < steps.length - 1 && (
                <ArrowRight className="absolute -right-3.5 top-8 hidden size-7 text-primary/30 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Servicios ──────────────────────────────────────────────────────────────────
function Servicios() {
  const services = [
    {
      icon: <Brain className="size-5 text-primary" />,
      title: "Acompañamiento individual",
      description:
        "Un espacio personal para explorar tus emociones, pensamientos y comportamientos con apoyo profesional.",
    },
    {
      icon: <Heart className="size-5 text-primary" />,
      title: "Manejo de ansiedad y estrés",
      description:
        "Herramientas prácticas para reconocer y gestionar la ansiedad, el estrés y la tensión del día a día.",
    },
    {
      icon: <MessageCircle className="size-5 text-primary" />,
      title: "Procesos emocionales",
      description:
        "Apoyo para atravesar duelos, cambios de vida, rupturas o momentos de incertidumbre con más recursos.",
    },
    {
      icon: <Users className="size-5 text-primary" />,
      title: "Desarrollo personal",
      description:
        "Trabaja en autoestima, límites, comunicación y patrones que quieres transformar en tu vida.",
    },
  ];

  return (
    <section id="servicios" className="bg-card border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center gap-3 text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Servicios
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            ¿En qué puedo acompañarte?
          </h2>
          <p className="max-w-md text-muted-foreground">
            Cada proceso es único. Estas son algunas de las áreas en las que
            trabajo con mis consultantes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-5 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                {s.icon}
              </div>
              <h3 className="font-semibold text-foreground">{s.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contacto ───────────────────────────────────────────────────────────────────
function Contacto() {
  return (
    <section id="contacto" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left info */}
          <div className="flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Contacto
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              ¿Lista/o para dar el primer paso?
            </h2>
            <p className="text-muted-foreground leading-7">
              Escríbeme y con gusto me pongo en contacto contigo para coordinar
              nuestra primera conversación. Estoy aquí para escucharte.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="size-4 text-primary shrink-0" />
                Bogotá, Colombia · Consultas virtuales para todo el país y el exterior
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Video className="size-4 text-primary shrink-0" />
                Sesiones Virtuales
              </div>
            </div>

            {/* Quote */}
            <blockquote className="mt-4 border-l-2 border-primary/40 pl-4 italic text-sm text-muted-foreground">
              "El inicio de un proceso terapéutico es el comienzo de conocerte
              de una manera diferente."
            </blockquote>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-8 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="text-base font-bold text-primary leading-none">Ψ</span>
          <span>Katherine Hernández · Psicóloga Clínica</span>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          Bogotá, Colombia
        </div>

        {/* Social links placeholders */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="Instagram"
            className="size-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <AtSign className="size-3.5" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="size-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <Globe className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-1">
        <Hero />
        <AnimateIn>
          <SobreMi />
        </AnimateIn>
        <AnimateIn>
          <ComoTrabajo />
        </AnimateIn>
        <AnimateIn>
          <Servicios />
        </AnimateIn>
        <AnimateIn>
          <Faq />
        </AnimateIn>
        <AnimateIn>
          <Contacto />
        </AnimateIn>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
