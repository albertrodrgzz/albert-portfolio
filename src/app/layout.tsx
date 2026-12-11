import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import BackgroundEffects from "@/components/BackgroundEffects";
import CommandPalette from "@/components/CommandPalette";
import ScanlineOverlay from "@/components/ScanlineOverlay";
import { profileData } from "@/data/profile";
import "./globals.css";

const SITE_URL = "https://albert-portfolio-chi.vercel.app";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Albert Rodríguez | Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
    template: "%s | Albert Rodríguez",
  },
  description:
    "Portafolio profesional de Albert Rodríguez. Desarrollador Web Full-Stack & Especialista en Infraestructura IT, enfocado en aplicaciones web escalables, bases de datos relacionales y soluciones de infraestructura IT en producción.",
  keywords: [
    "Albert Rodríguez",
    "Desarrollador Web Full-Stack",
    "Especialista en Infraestructura IT",
    "Kredentia",
    "SIGED",
    "NetManager",
    "Overlock",
    "Next.js",
    "TypeScript",
    "PHP MVC",
    "MySQL",
    "Docker",
    "Venezuela",
  ],
  authors: [{ name: "Albert Rodríguez", url: SITE_URL }],
  creator: "Albert Rodríguez",
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: SITE_URL,
    title:
      "Albert Rodríguez | Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
    description:
      "Desarrollador Web Full-Stack & Especialista en Infraestructura IT. Aplicaciones web escalables, bases de datos relacionales y soluciones de infraestructura IT en producción.",
    siteName: "Albert Rodríguez | Portafolio",
    images: [
      {
        url: "/albert-rodriguez-fullstack.webp",
        width: 600,
        height: 600,
        alt: "Albert Rodríguez - Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Albert Rodríguez | Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
    description:
      "Desarrollador Web Full-Stack & Especialista en Infraestructura IT. Aplicaciones web escalables, bases de datos relacionales y soluciones de infraestructura IT en producción.",
    images: ["/albert-rodriguez-fullstack.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileData.name,
  jobTitle: profileData.role,
  email: `mailto:${profileData.email}`,
  url: SITE_URL,
  sameAs: [profileData.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ciudad Bolívar",
    addressCountry: "VE",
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-neutral-950 font-sans text-neutral-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <BackgroundEffects />
        <div className="relative z-10 flex flex-1 flex-col">
          <Navbar />
          {children}
          <CommandPalette />
        </div>
        <ScanlineOverlay />
      </body>
    </html>
  );
}
