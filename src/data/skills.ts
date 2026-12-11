import {
  AppWindow,
  Bot,
  Boxes,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  HardDrive,
  LayoutPanelLeft,
  Network,
  Paintbrush,
  Server,
  TerminalSquare,
  Wrench,
} from "lucide-react";
import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend Moderno",
    icon: LayoutPanelLeft,
    description:
      "Construcción de interfaces web responsivas, accesibles y modulares con estándares modernos.",
    skills: [
      {
        name: "React & Next.js",
        icon: AppWindow,
        highlight: "App Router • Server & Client Components • UI modular",
      },
      {
        name: "TypeScript & JavaScript (ES6+)",
        icon: FileCode2,
        highlight: "Tipado estricto • Código asíncrono • Arquitectura mantenible",
      },
      {
        name: "Tailwind CSS & Bootstrap",
        icon: Paintbrush,
        highlight: "Diseño mobile-first • Sistemas utilitarios • Interfaces responsivas",
      },
      {
        name: "HTML5 & CSS3",
        icon: Code2,
        highlight: "Maquetación semántica • Accesibilidad • Rendimiento web",
      },
    ],
  },
  {
    category: "Backend & Bases de Datos",
    icon: Server,
    description:
      "Lógica de servidor estructurada, modelado relacional e integración de APIs.",
    skills: [
      {
        name: "PHP 8 (POO & MVC)",
        icon: Server,
        highlight: "Arquitectura nativa • Enrutamiento • PDO seguro y sesiones",
      },
      {
        name: "MySQL & MariaDB",
        icon: Database,
        highlight:
          "Modelado Entidad-Relación (3NF) • Transacciones ACID • Consultas optimizadas",
      },
      {
        name: "Arquitectura Web & APIs",
        icon: TerminalSquare,
        highlight:
          "Endpoints JSON • Validación de datos • Generación PDF y ETL Excel",
      },
    ],
  },
  {
    category: "DevOps & Flujo de Ingeniería",
    icon: Boxes,
    description:
      "Entornos reproducibles, control de versiones e integración continua.",
    skills: [
      {
        name: "Docker",
        icon: Boxes,
        highlight: "Contenerización de entornos PHP/MySQL y despliegues reproducibles",
      },
      {
        name: "Git & GitHub",
        icon: GitBranch,
        highlight: "Control de versiones • Flujos con ramas • CI con GitHub Actions",
      },
      {
        name: "Entornos & Tooling",
        icon: Code2,
        highlight: "DBeaver • Laragon • VS Code • Despliegue en Vercel",
      },
      {
        name: "Desarrollo Asistido por IA",
        icon: Bot,
        highlight:
          "Flujos con agentes y revisión técnica para acelerar entregas y calidad",
      },
    ],
  },
  {
    category: "Infraestructura & Soporte IT",
    icon: HardDrive,
    description:
      "Administración autónoma de redes locales, sistemas y continuidad operativa.",
    skills: [
      {
        name: "Redes LAN & Routers",
        icon: Network,
        highlight:
          "Segmentación local • Conectividad • Diagnóstico de enlaces y equipos",
      },
      {
        name: "Sistemas Windows & Linux",
        icon: Cpu,
        highlight:
          "Administración de entornos • Servicios locales • Permisos y mantenimiento",
      },
      {
        name: "Infraestructura & Soporte L2/L3",
        icon: Wrench,
        highlight:
          "Diagnóstico avanzado de hardware • Recuperación y continuidad operativa",
      },
    ],
  },
];
