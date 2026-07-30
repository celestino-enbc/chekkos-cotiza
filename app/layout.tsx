import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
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
      <body className={`${outfit.variable} ${outfit.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
