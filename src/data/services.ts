import { Database, LayoutPanelLeft, ServerCog } from "lucide-react";
import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    title: "Desarrollo Web Full-Stack",
    description:
      "Construcción de interfaces modulares con Next.js y TypeScript, junto con aplicaciones web estructuradas bajo arquitectura MVC en PHP 8 (MVC) / Laravel.",
    icon: LayoutPanelLeft,
  },
  {
    title: "Bases de Datos & APIs",
    description:
      "Modelado entidad-relación, normalización, consultas optimizadas en MySQL / PostgreSQL e integración de APIs REST para sistemas administrativos y de control.",
    icon: Database,
  },
  {
    title: "Infraestructura IT & Automatización",
    description:
      "Administración autónoma de redes LAN, entornos Windows/Linux, contenerización con Docker y automatización de flujos operativos e ingesta de datos.",
    icon: ServerCog,
  },
];
