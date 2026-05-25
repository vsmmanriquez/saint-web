import type { Metadata } from "next";
import { Russo_One, Chakra_Petch } from "next/font/google";
import "./globals.css";

const russoOne = Russo_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-russo-one",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra-petch",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saint — Servidor Privado Dofus 1.29",
  description: "El servidor privado de Dofus 1.29 para la comunidad hispana. Revive la aventura clásica con mecánicas originales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${russoOne.variable} ${chakraPetch.variable}`}>
      <body>{children}</body>
    </html>
  );
}
