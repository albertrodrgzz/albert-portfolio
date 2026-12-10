import {
  AppWindow,
  Bot,
  Boxes,
  Code2,
  Component,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  HardDrive,
  LayoutPanelLeft,
  Network,
  Paintbrush,
  Printer,
  Server,
  Table2,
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
        highlight: "App Router • Server & Client Components • Hooks y estado modular",
      },
      {
        name: "TypeScript & JavaScript (ES6+)",
        icon: FileCode2,
        highlight: "Tipado estricto • Código asíncrono • Arquitectura mantenible",
      },
      {
        name: "HTML5 & CSS3",
        icon: Code2,
        highlight: "Maquetación semántica • Diseño responsivo • Accesibilidad web",
      },
      {
        name: "Tailwind CSS & Bootstrap",
        icon: Paintbrush,
        highlight: "Sistemas de diseño utilitarios • UI adaptativa multi-dispositivo",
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
        name: "PHP 8 (MVC) & Laravel",
        icon: Server,
        highlight: "Arquitectura orientada a objetos • Enrutamiento • PDO y seguridad",
      },
      {
        name: "Python",
        icon: TerminalSquare,
        highlight: "Automatización de scripts • Procesamiento de datos • Tooling",
      },
      {
        name: "MySQL, MariaDB & PostgreSQL",
        icon: Database,
        highlight: "Consultas optimizadas • Transacciones ACID • Integridad referencial",
      },
      {
        name: "Modelado Entidad-Relación & REST APIs",
        icon: Table2,
        highlight: "Normalización de esquemas • Endpoints JSON • Integración de servicios",
      },
    ],
  },
  {
    category: "DevOps & Herramientas",
    icon: Boxes,
    description:
      "Entornos reproducibles, control de versiones y flujos de desarrollo asistido.",
    skills: [
      {
        name: "Docker, Git & GitHub",
        icon: GitBranch,
        highlight: "Contenerización • Control de versiones • Flujos colaborativos",
      },
      {
        name: "DBeaver, Laragon & XAMPP",
        icon: Component,
        highlight: "Gestión visual de bases de datos • Entornos locales PHP/SQL",
      },
      {
        name: "VS Code",
        icon: Code2,
        highlight: "Entorno de desarrollo optimizado • Debugging y extensiones",
      },
      {
        name: "Desarrollo asistido por IA (Claude Code, OpenRouter)",
        icon: Bot,
        highlight:
          "Desarrollo asistido por IA para acelerar el ciclo de entrega y asegurar estándares de calidad de código",
      },
    ],
  },
  {
    category: "Infraestructura & Soporte IT",
    icon: HardDrive,
    description:
      "Administración autónoma de redes locales, sistemas operativos y equipamiento.",
    skills: [
      {
        name: "Redes LAN",
        icon: Network,
        highlight: "Configuración de red local • Conectividad • Diagnóstico de enlaces",
      },
      {
        name: "Administración de Sistemas Windows/Linux",
        icon: Cpu,
        highlight: "Gestión de entornos • Permisos, servicios y mantenimiento operativo",
      },
      {
        name: "Mantenimiento y diagnóstico de hardware",
        icon: Wrench,
        highlight: "Detección de fallas • Reemplazo de componentes • Optimización",
      },
      {
        name: "Configuración de periféricos",
        icon: Printer,
        highlight: "Instalación en red • Impresoras, escáneres y estaciones de trabajo",
      },
    ],
  },
];
