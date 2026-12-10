import { Database, LayoutPanelLeft, ServerCog } from "lucide-react";
import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    title: "Desarrollo Web Full-Stack",
    description:
      "Aporte inmediato en equipos de ingeniería construyendo interfaces modulares con Next.js y TypeScript, junto con backends MVC mantenibles en PHP 8 / Laravel.",
    icon: LayoutPanelLeft,
  },
  {
    title: "Arquitectura de Datos & APIs",
    description:
      "Modelado entidad-relación, normalización, consultas optimizadas en MySQL/PostgreSQL y diseño de APIs REST confiables para sistemas críticos de negocio.",
    icon: Database,
  },
  {
    title: "Infraestructura IT & Automatización",
    description:
      "Administración autónoma de redes LAN, entornos Windows/Linux, contenerización con Docker y automatización de flujos operativos para reducir carga manual.",
    icon: ServerCog,
  },
];
