import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Katherine Hernández — Psicóloga Clínica",
  description:
    "Acompañamiento psicológico virtual. Consultas individuales para adultos y adolescentes en Colombia y el exterior.",
  openGraph: {
    title: "Katherine Hernández — Psicóloga Clínica",
    description:
      "Acompañamiento psicológico virtual cercano y a tu ritmo. Consultas desde donde estés en Colombia y el exterior.",
    type: "website",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Katherine Hernández — Psicóloga Clínica",
    description:
      "Acompañamiento psicológico virtual cercano y a tu ritmo. Consultas desde donde estés en Colombia y el exterior.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
