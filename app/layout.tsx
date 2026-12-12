import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aryandi Sulaksana — IT Specialist | Network, VMware, CCTV, IP-PABX",
  description:
    "Portfolio dan CV interaktif Aryandi Sulaksana, IT Specialist dengan 10+ tahun pengalaman di network infrastructure, VMware vSphere, CCTV, IP-PABX, Windows Server, dan IT support.",
  openGraph: {
    title: "Aryandi Sulaksana — IT Specialist",
    description: "IT Engineer di Yanfeng Global Automotive. Network · VMware · CCTV · IP-PABX.",
    type: "website",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${jakartaSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
