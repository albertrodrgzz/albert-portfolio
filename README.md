# Albert Rodríguez | Portafolio Profesional

![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![CI](https://img.shields.io/badge/GitHub_Actions-CI-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)

Portafolio profesional de **Albert Rodríguez** — Desarrollador Web Full-Stack & Especialista en Infraestructura IT. Construido con arquitectura modular, separación estricta entre datos, tipado y UI, SEO técnico con datos estructurados y validación continua mediante GitHub Actions.

🔗 **[Visitar Portafolio en Vivo](https://albert-portfolio-chi.vercel.app)**

---

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router, Server & Client Components, Turbopack)
- **Lenguaje:** TypeScript (`strict: true`)
- **UI & Estilos:** React 19, Tailwind CSS v4, Framer Motion, Lucide React
- **SEO Técnico:** Metadata API (`es_VE`), OpenGraph, Twitter Cards, `robots.ts`, `sitemap.ts` y Schema JSON-LD (`Person`)
- **Calidad & CI:** ESLint (`eslint-config-next`), TypeScript Compiler (`tsc --noEmit`), GitHub Actions

---

## Proyectos Destacados (Grid 2x2 + Modal Interactivo)

1. **Kredentia Platform (ISPEB):** Certificación institucional y validación QR con hash SHA-256, ingesta masiva `.xlsx` (ACID) y exportación PDF/X-4 CMYK (8 tarjetas por pliego A4).
2. **SIGED — Expedientes Digitales (ISPEB):** Plataforma de control administrativo para ~50 usuarios de Telemática con búsqueda centralizada, logs de auditoría y reportes TCPDF.
3. **Catálogo Web Overlock:** Catálogo comercial mobile-first en Next.js y TypeScript con conversión directa vía WhatsApp Click-to-Chat ([Demo en Vivo](https://overlock-store.pages.dev/)).
4. **NetManager — Gestión de Redes y Routers (ISPEB):** Control centralizado de topología LAN, equipos de red, direccionamiento IP y diagnóstico operativo.

---

## Arquitectura Modular

El proyecto separa de forma estricta los contratos de tipos, la capa de datos y los componentes de presentación:

```text
.
├── .github/workflows/
│   └── ci.yml                       # Pipeline CI en Node 20 (typecheck, lint, build)
├── public/
│   ├── albert-rodriguez-fullstack.webp
│   ├── cv_albert_rodriguez.pdf      # CV descargable desde Navbar y Hero
│   └── projects/                    # Capturas WebP optimizadas (kredentia, siged, overlock, netmanager)
└── src/
    ├── app/                         # App Router, layout global, JSON-LD, robots.ts y sitemap.ts
    ├── types/
    │   └── portfolio.ts             # Interfaces estrictas (Profile, ExperienceItem, EducationItem, SkillCategory, ProjectCaseStudy, etc.)
    ├── data/                        # Capa de datos tipada (sin lógica de UI)
    │   ├── profile.ts
    │   ├── experience.ts
    │   ├── skills.ts
    │   ├── projects.ts
    │   ├── services.ts
    │   └── contact.ts
    ├── hooks/
    │   └── useTypingEffect.ts
    └── components/
        ├── layout/
        │   └── Navbar.tsx
        ├── projects/                # Subcomponentes reutilizables de casos de estudio
        │   ├── ProjectCard.tsx
        │   ├── ProjectModal.tsx
        │   ├── ProjectGallery.tsx   # Carrusel con navegación por teclado, miniaturas y zoom
        │   ├── ProjectMetrics.tsx
        │   └── ProjectPipeline.tsx
        ├── HeroSection.tsx
        ├── AboutSection.tsx
        ├── ExperienceSection.tsx    # Timeline laboral + Formación y Certificaciones
        ├── SkillsSection.tsx
        ├── ProjectsSection.tsx
        ├── ServicesSection.tsx      # Áreas de Aporte / Especialidades
        └── ContactSection.tsx
```

---

## Pipeline de CI/CD

El repositorio incluye un workflow en [`.github/workflows/ci.yml`](.github/workflows/ci.yml) que se ejecuta automáticamente en cada `push` y `pull_request` hacia `main` sobre **Node.js 20**:

1. `npm ci` — Instalación limpia de dependencias.
2. `npx tsc --noEmit` — Verificación de tipos en modo estricto.
3. `npm run lint` — Análisis estático con ESLint (`eslint-config-next`).
4. `npm run build` — Compilación de producción con Next.js.

---

## Instalación y Uso Local

### Requisitos previos
- Node.js 20+
- npm

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/albertrodrgzz/albert-portfolio.git
cd albert-portfolio

# 2. Instalar dependencias
npm ci

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Comandos de verificación y build

```bash
# Verificación de tipos
npx tsc --noEmit

# Linter
npm run lint

# Build de producción
npm run build

# Servir build de producción
npm run start
```
