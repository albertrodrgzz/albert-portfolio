import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "ispeb",
    role: "Técnico Informático y Desarrollador Web",
    organization: "ISPEB",
    period: "Jul 2024 - Actualidad",
    location: "Ciudad Bolívar, Venezuela",
    highlights: [
      "Desarrollo e implementación de Kredentia (validación QR), SIGED (expedientes) y NetManager (gestión de redes LAN).",
      "Administración autónoma de infraestructura tecnológica interna, estaciones de trabajo y conectividad LAN.",
      "Soporte operativo y automatización de procesos administrativos y de certificación institucional.",
    ],
  },
  {
    id: "freelance",
    role: "Desarrollador Web & Especialista en Soporte IT",
    organization: "Servicios Independientes",
    period: "Ene 2024 - Actualidad",
    location: "Remoto / Presencial",
    highlights: [
      "Construcción de catálogos y aplicaciones web responsivas con enfoque en rendimiento y código mantenible.",
      "Automatización de flujos de desarrollo con agentes de IA para acelerar entregas y revisión técnica.",
      "Diagnóstico avanzado de hardware, recuperación de sistemas y configuración de redes.",
    ],
  },
  {
    id: "flacash",
    role: "Asesor de Soporte y Atención al Cliente",
    organization: "Flacash",
    period: "Ene 2024 - Ago 2024",
    location: "Modalidad Remota",
    highlights: [
      "Gestión y seguimiento de cartera de clientes en entorno remoto de alta demanda.",
      "Elaboración de documentación técnica estructurada para procesos de soporte.",
      "Resolución ágil de incidencias operativas bajo presión garantizando continuidad del servicio.",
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
