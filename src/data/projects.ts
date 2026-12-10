import {
  Database,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderSearch,
  Lock,
  MessageCircle,
  QrCode,
  ScanLine,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "kredentia-ispeb",
    terminalHost: "kredentia.onrender.com",
    badges: [
      {
        label: "Caso de Estudio Institucional - Producción",
        variant: "production",
        pulse: true,
      },
      {
        label: "ISPEB",
        variant: "institution",
      },
    ],
    platformLabel: "Kredentia Platform",
    architectureLabel: "Sistema de Certificación y Validación QR para Funcionarios",
    title: "Kredentia Platform — Certificación y Validación QR (ISPEB)",
    summary: {
      prefix:
        "Sistema institucional en producción para emisión y verificación pública de credenciales oficiales con ",
      highlight: "código QR criptográfico",
      suffix:
        ". Permite comprobar la autenticidad del funcionario en campo desde cualquier smartphone sin login, automatizando la importación masiva de nóminas (.xlsx) y la generación de diplomas oficiales en PDF.",
    },
    metrics: [
      {
        value: "+200",
        label: "Funcionarios",
        detail: "Certificados con QR único",
        icon: Users,
        color: "text-emerald-400",
      },
      {
        value: "0 Login",
        label: "Validación QR",
        detail: "Inspección instantánea en campo",
        icon: ScanLine,
        color: "text-sky-400",
      },
      {
        value: ".xlsx",
        label: "Ingesta Masiva",
        detail: "Importación por lotes ACID",
        icon: FileSpreadsheet,
        color: "text-amber-400",
      },
      {
        value: "PDF",
        label: "Diplomas Auto",
        detail: "Emisión oficial con FPDF/FPDI",
        icon: FileCheck2,
        color: "text-purple-400",
      },
    ],
    pipelineTitle: "Pipeline de Certificación y Validación QR",
    pipelineStatusLabel: "Live System Flow",
    pipeline: [
      {
        step: "01",
        title: "Ingesta por Lotes",
        description:
          "Carga masiva de expedientes desde Excel (.xlsx) mediante PhpSpreadsheet",
        icon: FileSpreadsheet,
      },
      {
        step: "02",
        title: "Emisión Criptográfica",
        description:
          "Generación de token y QR único con Endroid QR vinculado al funcionario",
        icon: QrCode,
      },
      {
        step: "03",
        title: "Escaneo en Campo",
        description:
          "Validación pública instantánea desde cualquier móvil sin requerir login",
        icon: ScanLine,
      },
      {
        step: "04",
        title: "Diploma PDF Oficial",
        description:
          "Renderizado dinámico de credenciales y certificados con FPDF & FPDI",
        icon: FileCheck2,
      },
    ],
    capabilities: [
      {
        title: "Validación Criptográfica QR",
        description:
          "Tokens únicos vinculados al expediente institucional para certificar funcionarios con validez oficial.",
        icon: ShieldCheck,
        badge: "Validación Criptográfica",
      },
      {
        title: "Verificación Pública en Campo",
        description:
          "Consulta inmediata de cargo, estatus activo y autenticidad desde smartphone sin fricción ni inicio de sesión.",
        icon: ScanLine,
        badge: "Móvil & Zero-Login",
      },
      {
        title: "Motor PDF Oficial en Servidor",
        description:
          "Generación automatizada de diplomas y credenciales mediante FPDF y FPDI con folios y sellos oficiales.",
        icon: FileCheck2,
        badge: "Automatización PDF",
      },
      {
        title: "Pipeline ETL Masivo (.xlsx)",
        description:
          "Importación por lotes con PhpSpreadsheet, sanitización estricta y transacciones ACID en MySQL.",
        icon: Database,
        badge: "Procesamiento por Lotes",
      },
    ],
    techStack: [
      "PHP 8.3 Nativo (MVC)",
      "MySQL",
      "Docker",
      "FPDF & FPDI",
      "PhpSpreadsheet",
      "Endroid QR",
    ],
    demoCredentials: {
      title: "Credenciales para Probar el Panel Administrativo",
      subtitle: "Acceso evaluativo listo para iniciar sesión en la demo en vivo.",
      user: "user@ispeb.gob.ve",
      password: "user123",
    },
    image: "/projects/kredentia.webp",
    imageAlt: "Captura del sistema Kredentia Platform para certificación y validación QR",
    institutionalLabel: "Proyecto Institucional — Código y Arquitectura",
    repoUrl: "https://github.com/albertrodrgzz/docencia_qr",
    repoLabel: "Ver Código en GitHub",
  },
  {
    id: "siged-ispeb",
    terminalHost: "siged.ispeb.internal",
    badges: [
      {
        label: "Implementación Institucional Activa",
        variant: "production",
        pulse: true,
      },
      {
        label: "ISPEB",
        variant: "institution",
      },
    ],
    platformLabel: "SIGED Platform",
    architectureLabel: "Plataforma de Control Administrativo y Digitalización",
    title: "SIGED — Sistema de Gestión de Expedientes Digitales (ISPEB)",
    summary: {
      prefix:
        "Plataforma web interna diseñada para la Dirección de Telemática que centraliza expedientes administrativos en ",
      highlight: "archivos digitales auditables",
      suffix:
        ", reduciendo drásticamente los tiempos de consulta física y garantizando trazabilidad completa mediante logs de auditoría de acceso y generación de reportes en TCPDF.",
    },
    metrics: [
      {
        value: "~50",
        label: "Usuarios",
        detail: "Dirección de Telemática digitalizada",
        icon: Users,
        color: "text-emerald-400",
      },
      {
        value: "100% DB",
        label: "Centralización",
        detail: "Registros unificados en MySQL",
        icon: Database,
        color: "text-sky-400",
      },
      {
        value: "Segundos",
        label: "Consulta Ágil",
        detail: "Reducción de búsqueda física",
        icon: FolderSearch,
        color: "text-amber-400",
      },
      {
        value: "Audit Log",
        label: "Trazabilidad",
        detail: "Registro de accesos y acciones",
        icon: Lock,
        color: "text-purple-400",
      },
    ],
    pipelineTitle: "Flujo de Digitalización y Control Administrativo",
    pipelineStatusLabel: "MVC Audit Pipeline",
    pipeline: [
      {
        step: "01",
        title: "Registro & Indexado",
        description:
          "Captura estructurada de expedientes administrativos bajo arquitectura MVC",
        icon: FileText,
      },
      {
        step: "02",
        title: "Persistencia Segura",
        description:
          "Almacenamiento relacional centralizado en MySQL con control de integridad",
        icon: Database,
      },
      {
        step: "03",
        title: "Auditoría de Acceso",
        description:
          "Bitácora automática de consultas, modificaciones y usuario responsable",
        icon: Lock,
      },
      {
        step: "04",
        title: "Reportes TCPDF",
        description:
          "Exportación de fichas y constancias administrativas listas para archivo",
        icon: FileCheck2,
      },
    ],
    capabilities: [
      {
        title: "Centralización de Expedientes",
        description:
          "Unificación de registros administrativos de la Dirección de Telemática en una base de datos relacional consultable.",
        icon: Database,
        badge: "MySQL & MVC",
      },
      {
        title: "Búsqueda Rápida Multi-Criterio",
        description:
          "Localización inmediata de expedientes y documentos sin depender de archivos físicos.",
        icon: FolderSearch,
        badge: "Eficiencia Operativa",
      },
      {
        title: "Logs de Auditoría de Acceso",
        description:
          "Trazabilidad de cada consulta y operación realizada por los ~50 usuarios del sistema.",
        icon: Lock,
        badge: "Control & Seguridad",
      },
      {
        title: "Generación de Documentos TCPDF",
        description:
          "Emisión automatizada de reportes y comprobantes administrativos con formato institucional.",
        icon: FileText,
        badge: "Reportes PDF",
      },
    ],
    techStack: [
      "PHP",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "TCPDF",
      "Arquitectura MVC",
    ],
    image: "/projects/siged.webp",
    imageAlt: "Captura del Sistema de Gestión de Expedientes Digitales SIGED",
    institutionalLabel: "Proyecto Institucional — Código y Arquitectura",
    repoUrl: "https://github.com/albertrodrgzz",
    repoLabel: "Ver Código en GitHub",
  },
  {
    id: "catalogo-overlock",
    terminalHost: "overlock.catalog.app",
    badges: [
      {
        label: "Proyecto Comercial / Producción",
        variant: "commercial",
        pulse: true,
      },
    ],
    platformLabel: "Overlock Storefront",
    architectureLabel: "E-Commerce Catalog & Mobile-First Order System",
    title: "Catálogo Web Overlock — E-Commerce & Pedidos por WhatsApp",
    summary: {
      prefix:
        "Catálogo comercial mobile-first desarrollado con Next.js y TypeScript para exhibición ágil de productos y ",
      highlight: "conversión directa a pedido por WhatsApp",
      suffix:
        ", combinando enrutamiento estricto, visualización clara de stock disponible y micro-interacciones fluidas con Framer Motion.",
    },
    metrics: [
      {
        value: "Mobile 1st",
        label: "UX Adaptativa",
        detail: "Interfaz optimizada para móviles",
        icon: Smartphone,
        color: "text-emerald-400",
      },
      {
        value: "En Vivo",
        label: "Stock Ágil",
        detail: "Visualización rápida de catálogo",
        icon: ShoppingBag,
        color: "text-sky-400",
      },
      {
        value: "Typed",
        label: "Rutas Estrictas",
        detail: "App Router + TypeScript estricto",
        icon: Zap,
        color: "text-amber-400",
      },
      {
        value: "1-Click",
        label: "Conversión WA",
        detail: "Pedido prearmado vía WhatsApp API",
        icon: MessageCircle,
        color: "text-purple-400",
      },
    ],
    pipelineTitle: "Flujo de Compra y Conversión Directa",
    pipelineStatusLabel: "Mobile-First Flow",
    pipeline: [
      {
        step: "01",
        title: "Exploración Mobile-First",
        description:
          "Navegación fluida por categorías y fichas de producto con Tailwind CSS",
        icon: Smartphone,
      },
      {
        step: "02",
        title: "Consulta de Stock",
        description:
          "Visualización ágil de disponibilidad, variantes y detalles del producto",
        icon: ShoppingBag,
      },
      {
        step: "03",
        title: "Enrutamiento Estricto",
        description:
          "Navegación rápida y tipada con Next.js App Router y Framer Motion",
        icon: Server,
      },
      {
        step: "04",
        title: "Pedido por WhatsApp",
        description:
          "Generación automática del resumen de compra directo a WhatsApp API",
        icon: MessageCircle,
      },
    ],
    capabilities: [
      {
        title: "Interfaz Optimizada para Móviles",
        description:
          "Diseño mobile-first pensado para compradores que navegan y realizan pedidos desde smartphone.",
        icon: Smartphone,
        badge: "Tailwind & Motion",
      },
      {
        title: "Visualización Ágil de Stock",
        description:
          "Presentación clara de disponibilidad y catálogo con carga rápida y filtrado directo.",
        icon: ShoppingBag,
        badge: "Catálogo Dinámico",
      },
      {
        title: "Enrutamiento Estricto en Next.js",
        description:
          "Estructura modular con TypeScript estricto para mantener integridad de rutas y datos.",
        icon: Server,
        badge: "Next.js & TS",
      },
      {
        title: "Conversión Directa a WhatsApp",
        description:
          "Integración con WhatsApp API para enviar el detalle del pedido listo para concretar la venta.",
        icon: MessageCircle,
        badge: "WhatsApp API",
      },
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "WhatsApp API Integration",
    ],
    image: "/projects/overlock.webp",
    imageAlt: "Captura del Catálogo Web Overlock optimizado para móviles",
    repoUrl: "https://github.com/albertrodrgzz",
    repoLabel: "Ver Repositorio",
  },
];
