import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CoreShift — Jejum que se adapta",
    template: "%s | CoreShift",
  },
  description:
    "Controle sua janela alimentar e desenvolva consistência sem culpa.",
  applicationName: "CoreShift",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CoreShift",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
