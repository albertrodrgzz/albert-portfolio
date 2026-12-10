import { Database, LayoutPanelLeft, Workflow } from "lucide-react";
import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    title: "Arquitectura Frontend",
    description:
      "Interfaces modulares y escalables con Next.js, TypeScript y Tailwind, pensadas para rendimiento y mantenibilidad a largo plazo.",
    icon: LayoutPanelLeft,
  },
  {
    title: "Bases de Datos",
    description:
      "Diseño de esquemas relacionales, optimización de consultas e integridad de datos para sistemas que no pueden fallar.",
    icon: Database,
  },
  {
    title: "Automatización",
    description:
      "Scripts, pipelines y jobs programados que eliminan tareas manuales repetitivas y reducen el margen de error humano.",
    icon: Workflow,
  },
];
