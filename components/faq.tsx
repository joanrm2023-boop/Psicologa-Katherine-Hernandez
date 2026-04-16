"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "¿La terapia virtual funciona igual que la presencial?",
    answer:
      "Sí. Numerosos estudios muestran que la terapia online tiene la misma efectividad que la presencial. La videollamada permite crear un espacio de confianza y trabajo profundo igual que en consultorio, con la ventaja de que puedes conectarte desde la comodidad de tu hogar.",
  },
  {
    question: "¿Es confidencial lo que hablo en sesión?",
    answer:
      "Absolutamente. Todo lo que compartas en consulta está protegido por el secreto profesional. La información que me brindes nunca será compartida con terceros, salvo en situaciones de riesgo vital, que son la excepción contemplada en el código de ética profesional.",
  },
  {
    question: "¿Cómo es la primera sesión?",
    answer:
      "La primera sesión es un espacio de exploración. Conversamos sobre lo que te trajo a consulta, tu historia y lo que esperas del proceso. No hay nada que preparar — solo llegar con disposición. Al final definimos si continuamos y cómo sería el proceso.",
  },
  {
    question: "¿Cada cuánto son las sesiones?",
    answer:
      "Lo definimos juntos según tu proceso y necesidades. Generalmente se recomienda una sesión semanal al inicio para generar continuidad. Con el tiempo y el avance, el ritmo puede espaciarse.",
  },
  {
    question: "¿Qué necesito para conectarme a la sesión?",
    answer:
      "Solo necesitas un dispositivo con cámara y micrófono (computador, tablet o celular), conexión a internet estable y un lugar privado donde puedas hablar con tranquilidad. Usamos Google Meet, que es gratuito y no requiere instalación.",
  },
  {
    question: "¿Atiendes fuera de Colombia?",
    answer:
      "Sí. Al ser consultas virtuales puedo acompañar a personas en cualquier ciudad de Colombia y también en el exterior. Solo ajustamos el horario según la zona horaria.",
  },
];

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        <span>{question}</span>
        {open ? (
          <Minus className="size-4 text-primary shrink-0" />
        ) : (
          <Plus className="size-4 text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <p className="pb-5 text-sm leading-7 text-muted-foreground">
          {answer}
        </p>
      )}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-card border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center gap-3 text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            ¿Tienes dudas? Es normal
          </h2>
          <p className="max-w-md text-muted-foreground">
            Aquí resuelvo las preguntas más comunes antes de iniciar un proceso
            terapéutico.
          </p>
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-background px-6">
          {faqs.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
