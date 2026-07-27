import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FESTIC | Seu evento completo em um só lugar",
  description: "Encontre fornecedores, monte seu evento e contrate tudo pela FESTIC."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
