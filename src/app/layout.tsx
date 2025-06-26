import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { DemoProvider } from "@/lib/context/DemoContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EnergyAI Brasil | Soluções de IA para o Setor Elétrico",
  description:
    "Transformando o setor elétrico brasileiro com soluções avançadas de inteligência artificial para monitoramento, previsão e otimização de recursos energéticos.",
  keywords:
    "IA energética, setor elétrico, Brasil, inteligência artificial, energia renovável, smart grid, análise preditiva",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <DemoProvider>{children}</DemoProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
