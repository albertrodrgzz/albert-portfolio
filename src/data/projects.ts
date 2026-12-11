import type { ProjectCaseStudy } from "@/types/portfolio";

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "kredentia-ispeb",
    title: "Kredentia Platform",
    subtitle: "Sistema de Certificación y Validación QR para Funcionarios",
    category: "Institucional • ISPEB",
    status: "Producción Interna",
    summary:
      "Emisión y validación pública de credenciales con hash SHA-256, ingesta masiva .xlsx ACID y exportación PDF/X-4 CMYK (8 tarjetas por pliego A4).",
    coverImage: "/projects/kredentia/dashboard.webp",
    gallery: [
      {
        src: "/projects/kredentia/dashboard.webp",
        alt: "Dashboard principal de Kredentia Platform",
        caption:
          "Panel operativo con métricas de funcionarios certificados y control de emisiones.",
      },
      {
        src: "/projects/kredentia/login.webp",
        alt: "Pantalla de inicio de sesión de Kredentia Platform",
        caption:
          "Acceso administrativo autenticado para la gestión institucional de credenciales.",
      },
      {
        src: "/projects/kredentia/directorio.webp",
        alt: "Directorio de funcionarios en Kredentia Platform",
        caption:
          "Directorio con búsqueda, importación masiva .xlsx (ACID) y verificación QR SHA-256.",
      },
      {
        src: "/projects/kredentia/credencial-qr.webp",
        alt: "Vista pública de validación de credencial QR en Kredentia",
        caption:
          "Validación pública en campo mediante código QR y hash SHA-256 sin requerir inicio de sesión.",
      },
      {
        src: "/projects/kredentia/reportes-pdf.webp",
        alt: "Módulo de reportes y exportación PDF/X-4 CMYK en Kredentia",
        caption:
          "Exportación PDF/X-4 CMYK con grilla de 8 tarjetas por pliego A4 y diplomas oficiales.",
      },
      {
        src: "/projects/kredentia/usuarios-rbac.webp",
        alt: "Gestión de usuarios y roles RBAC en Kredentia Platform",
        caption:
          "Control de acceso basado en roles (RBAC) para operadores y administradores institucionales.",
      },
    ],
    metrics: [
      { label: "Certificados", value: "+200" },
      { label: "Verificación QR", value: "SHA-256" },
      { label: "Ingesta Lotes", value: ".xlsx ACID" },
      { label: "Impresión", value: "PDF/X-4 A4" },
    ],
    pipeline: [
      {
        step: "01",
        title: "Ingesta .xlsx ACID",
        description:
          "Importación masiva de nóminas mediante PhpSpreadsheet con transacciones ACID en MySQL.",
      },
      {
        step: "02",
        title: "Token QR SHA-256",
        description:
          "Generación de identificador único con hash SHA-256 y código QR vía Endroid QR.",
      },
      {
        step: "03",
        title: "Validación Pública",
        description:
          "Escaneo instantáneo en campo desde cualquier smartphone sin requerir inicio de sesión.",
      },
      {
        step: "04",
        title: "Exportación PDF/X-4",
        description:
          "Renderizado de diplomas y pliegos PDF/X-4 CMYK (8 tarjetas por hoja A4) con FPDF/FPDI.",
      },
    ],
    stack: [
      "PHP 8.3 (MVC)",
      "MySQL",
      "Docker",
      "FPDF & FPDI",
      "PhpSpreadsheet",
      "Endroid QR",
    ],
    repoUrl: "https://github.com/albertrodrgzz/docencia_qr",
  },
  {
    id: "siged-ispeb",
    title: "SIGED — Expedientes Digitales",
    subtitle: "Plataforma de Control Administrativo y Digitalización",
    category: "Institucional • ISPEB",
    status: "Implementación Institucional Activa",
    summary:
      "Centralización de expedientes para ~50 usuarios de Telemática con búsqueda ágil, logs de auditoría de acceso y reportes en TCPDF.",
    coverImage: "/projects/siged/dashboard.webp",
    gallery: [
      {
        src: "/projects/siged/dashboard.webp",
        alt: "Módulo de estadísticas de SIGED ISPEB",
        caption:
          "Módulo de estadísticas operativas y resumen general de expedientes digitalizados.",
      },
      {
        src: "/projects/siged/login.webp",
        alt: "Inicio de sesión de SIGED ISPEB",
        caption:
          "Autenticación institucional con control de acceso por roles y registro de sesión.",
      },
      {
        src: "/projects/siged/funcionario.webp",
        alt: "Ficha del funcionario en SIGED",
        caption:
          "Ficha digital del funcionario con historial administrativo y documentos asociados.",
      },
      {
        src: "/projects/siged/vacaciones.webp",
        alt: "Balance vacacional en SIGED",
        caption:
          "Módulo de balance vacacional y emisión de constancias institucionales en TCPDF.",
      },
      {
        src: "/projects/siged/admin.webp",
        alt: "Panel administrativo y auditoría en SIGED",
        caption:
          "Gestión administrativa, control de usuarios y logs de auditoría de acceso.",
      },
    ],
    metrics: [
      { label: "Usuarios Activos", value: "~50" },
      { label: "Arquitectura", value: "PHP MVC" },
      { label: "Trazabilidad", value: "Audit Logs" },
      { label: "Reportes", value: "TCPDF" },
    ],
    pipeline: [
      {
        step: "01",
        title: "Registro MVC",
        description:
          "Captura estructurada de expedientes administrativos bajo arquitectura PHP MVC.",
      },
      {
        step: "02",
        title: "Persistencia MySQL",
        description:
          "Centralización relacional de registros eliminando búsquedas físicas en archivo.",
      },
      {
        step: "03",
        title: "Auditoría de Acceso",
        description:
          "Logs automáticos de consultas y modificaciones por usuario en Dirección de Telemática.",
      },
      {
        step: "04",
        title: "Reportes TCPDF",
        description:
          "Generación de fichas administrativas y constancias vacacionales listas para impresión.",
      },
    ],
    stack: [
      "PHP",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "TCPDF",
      "Arquitectura MVC",
    ],
    repoUrl: "https://github.com/albertrodrgzz/ISPEB_Expedientes",
  },
  {
    id: "catalogo-overlock",
    title: "Catálogo Web Overlock",
    subtitle: "E-Commerce Catalog & Mobile-First Order System",
    category: "Comercial • E-Commerce",
    status: "Proyecto Comercial",
    summary:
      "Catálogo mobile-first en Next.js y TypeScript con visualización ágil de stock, enrutamiento estricto y conversión directa vía WhatsApp Click-to-Chat.",
    coverImage: "/projects/overlock/principal.webp",
    gallery: [
      {
        src: "/projects/overlock/principal.webp",
        alt: "Vista principal mobile-first del Catálogo Web Overlock",
        caption:
          "Pantalla principal mobile-first con exploración rápida de categorías y catálogo.",
      },
      {
        src: "/projects/overlock/prenda.webp",
        alt: "Detalle de prenda en Catálogo Web Overlock",
        caption:
          "Ficha de producto con selección de variantes, tallas y disponibilidad en tiempo real.",
      },
      {
        src: "/projects/overlock/carrito.webp",
        alt: "Carrito y pedido por WhatsApp Click-to-Chat en Overlock",
        caption:
          "Resumen de pedido optimizado para conversión directa vía WhatsApp Click-to-Chat.",
      },
      {
        src: "/projects/overlock/productos.webp",
        alt: "Gestión de productos en Catálogo Web Overlock",
        caption:
          "Listado administrativo de inventario y control ágil de stock.",
      },
      {
        src: "/projects/overlock/admin.webp",
        alt: "Panel de administración de Catálogo Web Overlock",
        caption:
          "Panel de control para administración de catálogo y pedidos.",
      },
    ],
    metrics: [
      { label: "Diseño", value: "Mobile-First" },
      { label: "Pedidos", value: "Click-to-Chat" },
      { label: "Enrutamiento", value: "App Router" },
      { label: "Tipado", value: "TS Estricto" },
    ],
    pipeline: [
      {
        step: "01",
        title: "UX Mobile-First",
        description:
          "Exploración rápida de catálogo diseñada para navegación táctil en smartphones.",
      },
      {
        step: "02",
        title: "Consulta de Stock",
        description:
          "Visualización ágil de productos disponibles, variantes y precios actualizados.",
      },
      {
        step: "03",
        title: "Rutas Estrictas",
        description:
          "Enrutamiento tipado con Next.js App Router, TypeScript y transiciones Framer Motion.",
      },
      {
        step: "04",
        title: "WhatsApp Click-to-Chat",
        description:
          "Conversión directa enviando el resumen del pedido prearmado al canal comercial.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "WhatsApp Click-to-Chat",
    ],
    repoUrl: "https://github.com/albertrodrgzz/catalogo_overlock",
    demoUrl: "https://overlock-store.pages.dev/",
  },
  {
    id: "netmanager",
    title: "NetManager — Gestión de Redes y Routers",
    subtitle:
      "Control centralizado de topología LAN, equipos de red y direccionamiento IP",
    category: "Infraestructura • ISPEB",
    status: "Producción Interna",
    summary:
      "Aplicación web local desplegada como servicio para administrar routers, segmentos de red, inventario de puntos de acceso y diagnóstico operativo en la Dirección de Telemática.",
    coverImage: "/projects/netmanager/dashboard.webp",
    gallery: [
      {
        src: "/projects/netmanager/dashboard.webp",
        alt: "Dashboard principal de NetManager",
        caption:
          "Vista general de topología LAN, estado de nodos y métricas de inventario de red.",
      },
      {
        src: "/projects/netmanager/login.webp",
        alt: "Inicio de sesión de NetManager",
        caption:
          "Acceso autenticado para administradores de red y personal de Telemática.",
      },
      {
        src: "/projects/netmanager/listado.webp",
        alt: "Listado de equipos y direccionamiento IP en NetManager",
        caption:
          "Inventario centralizado de equipos, direcciones IP asignadas y subredes.",
      },
      {
        src: "/projects/netmanager/router.webp",
        alt: "Detalle y gestión de router en NetManager",
        caption:
          "Ficha técnica de router con parámetros de enlace, puerta de enlace y estado.",
      },
      {
        src: "/projects/netmanager/registro.webp",
        alt: "Formulario de registro de nodos de red en NetManager",
        caption:
          "Registro de nuevos routers, puntos de acceso y asignación de direccionamiento IP.",
      },
      {
        src: "/projects/netmanager/ubicaciones.webp",
        alt: "Gestión de ubicaciones y segmentos LAN en NetManager",
        caption:
          "Mapeo de ubicaciones físicas, departamentos y segmentos de red institucionales.",
      },
      {
        src: "/projects/netmanager/reporte.webp",
        alt: "Módulo de reportes operativos en NetManager",
        caption:
          "Generación de reportes de infraestructura e inventario de equipos de red.",
      },
    ],
    metrics: [
      { label: "Entorno", value: "Red LAN ISPEB" },
      { label: "Despliegue", value: "Servicio Windows" },
      { label: "Control", value: "IP / Routers" },
      { label: "Gestión", value: "Centralizada" },
    ],
    pipeline: [
      {
        step: "01",
        title: "Registro de Nodos",
        description:
          "Alta de routers, switches y puntos de acceso con datos de hardware y ubicación.",
      },
      {
        step: "02",
        title: "Asignación IP y Subredes",
        description:
          "Control centralizado de direccionamiento IPv4 y segmentos LAN por departamento.",
      },
      {
        step: "03",
        title: "Diagnóstico Operativo",
        description:
          "Verificación rápida de enlaces, gateways y disponibilidad de equipos en la red.",
      },
      {
        step: "04",
        title: "Reporte de Infraestructura",
        description:
          "Emisión de listados e informes técnicos actualizados para la Dirección de Telemática.",
      },
    ],
    stack: [
      "PHP 8",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "Redes LAN",
      "Laragon / Windows Services",
    ],
    repoUrl: "https://github.com/albertrodrgzz/netmanager.git",
  },
];
