import type { ContactLink } from "@/types/portfolio";

export const contactLinks: ContactLink[] = [
  {
    id: "github",
    title: "GitHub",
    subtitle: "Repositorios y código",
    href: "https://github.com/albertrodrgzz",
    actionLabel: "./perfil-github ↗",
    external: true,
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    subtitle: "(+58) 424-939-9005",
    href: "https://api.whatsapp.com/send?phone=584249399005&text=Hola%20Albert,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.",
    actionLabel: "./enviar-mensaje ↗",
    external: true,
  },
  {
    id: "email",
    title: "Email",
    subtitle: "albertro023@gmail.com",
    href: "mailto:albertro023@gmail.com",
    actionLabel: "abrir ↗",
    external: false,
    copyValue: "albertro023@gmail.com",
  },
];
