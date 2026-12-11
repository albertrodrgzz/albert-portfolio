import { Database, LayoutPanelLeft, ServerCog } from "lucide-react";
import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    title: "Desarrollo Web Full-Stack",
    description:
      "Construcción de interfaces modernas con Next.js y TypeScript, junto con sistemas backend mantenibles en PHP 8 bajo arquitectura MVC.",
    icon: LayoutPanelLeft,
  },
  {
    title: "Bases de Datos & Automatización",
    description:
      "Modelado relacional en MySQL/MariaDB, integridad transaccional ACID, reportes PDF automatizados e ingesta masiva de datos.",
    icon: Database,
  },
  {
    title: "Infraestructura IT & Redes",
    description:
      "Administración autónoma de redes LAN, routers, entornos Windows/Linux y contenerización con Docker para continuidad operativa.",
    icon: ServerCog,
  },
];
