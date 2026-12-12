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
  title: "Aryandi Sulaksana — IT Engineer",
  description:
    "Portfolio of Aryandi Sulaksana, IT Engineer with 12 years in IT. Network infrastructure, Windows Server, VMware vSphere, CCTV, IP-PABX, and internal production applications.",
  openGraph: {
    title: "Aryandi Sulaksana — IT Engineer",
    description: "IT Engineer at an automotive manufacturer. Network · VMware · CCTV · IP-PABX · Internal Apps.",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakartaSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
