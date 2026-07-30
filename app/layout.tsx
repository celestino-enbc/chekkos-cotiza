import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cotiza.chekkosmx.com"),
  title: "Cotizador Chekkos México — Recibe tu presupuesto por WhatsApp",
  description:
    "Cotiza lectores, impresoras, RFID, redes y computadoras móviles industriales. Recibe atención B2B por WhatsApp con el equipo Chekkos México.",
  openGraph: {
    title: "Cotizador Chekkos México",
    description:
      "Presupuesto B2B de tecnología industrial. Lectores, impresoras, RFID y más — vía WhatsApp.",
    url: "https://cotiza.chekkosmx.com",
    siteName: "Chekkos México",
    locale: "es_MX",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
