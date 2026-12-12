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
  metadataBase: new URL("https://aryandisulaksana.my.id"),
  title: "Aryandi Sulaksana | IT Engineer",
  description:
    "IT Engineer with 12 years in infrastructure and manufacturing digitalization. 10 production apps, 2 plants built from scratch, VPN replaced by private fiber optic.",
  alternates: {
    canonical: "https://aryandisulaksana.my.id",
  },
  openGraph: {
    title: "Aryandi Sulaksana | IT Engineer",
    description:
      "IT Engineer with 12 years in infrastructure and manufacturing digitalization. 10 production apps, 2 plants built from scratch, VPN replaced by private fiber optic.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: "https://aryandisulaksana.my.id",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryandi Sulaksana | IT Engineer",
    description:
      "IT Engineer with 12 years in infrastructure and manufacturing digitalization. 10 production apps, 2 plants built from scratch, VPN replaced by private fiber optic.",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Aryandi Sulaksana",
    jobTitle: "IT Engineer",
    url: "https://aryandisulaksana.my.id",
    sameAs: ["https://linkedin.com/in/aryandisulaksana"],
    knowsAbout: ["MikroTik", "VMware vSphere", "Windows Server", "Next.js", "Python"],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakartaSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
