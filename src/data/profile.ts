import type { Profile } from "@/types/portfolio";

export const profileData: Profile = {
  name: "Albert Rodríguez",
  role: "Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
  location: "Ciudad Bolívar, Venezuela (Remoto / Presencial)",
  email: "albertro023@gmail.com",
  github: "https://github.com/albertrodrgzz",
  phone: "(+58) 424-939-9005",
  cvPath: "/cv_albert_rodriguez.pdf",
  avatar: {
    src: "/albert-rodriguez-fullstack.webp",
    alt: "Albert Rodríguez - Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
  },
  fields: [
    {
      key: "nombre",
      value: "Albert Rodríguez",
      type: "string",
    },
    {
      key: "rol",
      value: "Desarrollador Web Full-Stack & Especialista en Infraestructura IT",
      type: "string",
    },
    {
      key: "ubicacion",
      value: "Ciudad Bolívar, Venezuela (Remoto / Presencial)",
      type: "string",
    },
    {
      key: "email",
      value: "albertro023@gmail.com",
      type: "string",
    },
    {
      key: "github",
      value: "https://github.com/albertrodrgzz",
      type: "string",
    },
    {
      key: "telefono",
      value: "(+58) 424-939-9005",
      type: "string",
    },
    {
      key: "disponible",
      value: true,
      type: "boolean",
    },
  ],
  bio: {
    comment: "// perfil profesional",
    summary:
      "Técnico Superior Universitario en Informática (cursando Ingeniería en Informática) con perfil híbrido de alto impacto. Especializado en desarrollo de aplicaciones web Full-Stack, arquitectura de bases de datos relacionales y administración autónoma de infraestructura IT. Experiencia implementando sistemas institucionales en producción que optimizan flujos operativos reales y automatizan procesos de certificación y control administrativo.",
  },
};
