import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "ispeb",
    role: "Técnico Informático y Desarrollador Web",
    organization: "ISPEB",
    period: "Jul 2024 - Actualidad",
    location: "Ciudad Bolívar, Venezuela",
    summary:
      "Desarrollo de Kredentia, SIGED, administración de infraestructura tecnológica interna y redes locales.",
    highlights: [
      "Desarrollo e implementación en producción de Kredentia (certificación y validación QR) y SIGED.",
      "Administración autónoma de infraestructura tecnológica interna, estaciones de trabajo y redes locales (LAN).",
      "Soporte técnico operativo y optimización de flujos administrativos mediante automatización web.",
    ],
  },
  {
    id: "freelance",
    role: "Desarrollador Web & Especialista en Soporte IT",
    organization: "Servicios Independientes",
    period: "Ene 2024 - Actualidad",
    location: "Remoto / Presencial",
    summary:
      "Desarrollo web responsivo, automatización de flujos con IA, diagnóstico avanzado de hardware y redes.",
    highlights: [
      "Construcción de aplicaciones y sitios web responsivos con enfoque en rendimiento y arquitectura limpia.",
      "Automatización de flujos operativos apoyada en herramientas de IA para acelerar entregas y calidad de código.",
      "Diagnóstico avanzado de hardware, configuración de periféricos y mantenimiento de redes.",
    ],
  },
  {
    id: "flacash",
    role: "Asesor de Soporte y Atención al Cliente",
    organization: "Flacash",
    period: "Ene 2024 - Ago 2024",
    location: "Modalidad Remota",
    summary:
      "Gestión de cartera de clientes, documentación técnica y resolución de incidencias bajo presión.",
    highlights: [
      "Atención y seguimiento de cartera de clientes en entorno remoto de alta demanda.",
      "Elaboración de documentación técnica clara y estructurada para procesos de soporte.",
      "Resolución ágil de incidencias operativas bajo presión con enfoque en continuidad del servicio.",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    title: "Ingeniería en Informática",
    institution: "Universidad Politécnica Territorial del Estado Bolívar (UPTEB)",
    status: "En curso",
  },
  {
    title: "T.S.U. en Informática",
    institution: "Universidad Politécnica Territorial del Estado Bolívar (UPTEB)",
    status: "Titulado",
  },
  {
    title: "Python Essentials 1",
    institution: "Cisco Networking Academy",
    status: "En curso",
  },
  {
    title: "Desarrollo Web (80h — HTML5 y CSS3)",
    institution: "Google Actívate",
    status: "Certificado",
  },
  {
    title: "Edición de Páginas Web",
    institution: "Campus Virtual INCES",
    status: "Certificado",
  },
];
