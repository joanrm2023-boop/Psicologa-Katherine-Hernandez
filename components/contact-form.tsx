"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle } from "lucide-react";

// ← Cambiar por el número de WhatsApp de Katherine cuando esté listo
const WHATSAPP_NUMBER = "573153963001";

type FormData = {
  name: string;
  email: string;
  phone: string;
  city: string;
  reason: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  city: "",
  reason: "",
};

function buildWhatsAppMessage(form: FormData): string {
  const lines = [
    "📋 *Nueva consulta desde la web*",
    "",
    `👤 *Nombre:* ${form.name}`,
    `📧 *Correo:* ${form.email}`,
    form.phone ? `📱 *Teléfono:* ${form.phone}` : null,
    form.city  ? `📍 *Ciudad:* ${form.city}`    : null,
    form.reason
      ? `\n💬 *Motivo de consulta:*\n${form.reason}`
      : null,
  ];

  return lines.filter(Boolean).join("\n");
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = buildWhatsAppMessage(form);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <CheckCircle className="size-12 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">
          ¡Listo, ya casi!
        </h3>
        <p className="text-muted-foreground max-w-sm">
          Se abrió WhatsApp con tu mensaje listo. Solo presiona{" "}
          <strong>Enviar</strong> y Katherine lo recibirá directamente.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
        >
          Volver al formulario
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Nombre completo <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre"
            className="h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Correo electrónico <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            className="h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Teléfono / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+57 300 000 0000"
            className="h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="city" className="text-sm font-medium text-foreground">
            Ciudad
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            placeholder="Bogotá, Medellín, …"
            className="h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="reason" className="text-sm font-medium text-foreground">
          ¿Sobre qué te gustaría hablar?{" "}
          <span className="text-muted-foreground text-xs">(opcional)</span>
        </label>
        <textarea
          id="reason"
          name="reason"
          rows={4}
          value={form.reason}
          onChange={handleChange}
          placeholder="Cuéntame un poco sobre lo que estás viviendo o lo que buscas trabajar en consulta…"
          className="rounded-lg border border-input bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors resize-none"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="self-start gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-11 rounded-full text-sm font-medium cursor-pointer"
      >
        Enviar mensaje
        <Send className="size-4" />
      </Button>
    </form>
  );
}
