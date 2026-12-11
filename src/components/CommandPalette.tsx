"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Check,
  Code2,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Layers,
  Mail,
  MessageCircle,
  Search,
  User,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { contactLinks } from "@/data/contact";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";

type CommandGroup = "Navegación" | "Acciones Rápidas" | "Proyectos";

interface CommandItem {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string;
  icon: LucideIcon;
  shortcut?: string;
  action: () => void;
}

const GROUP_ORDER: CommandGroup[] = [
  "Navegación",
  "Acciones Rápidas",
  "Proyectos",
];

function CommandPaletteDialog({
  onClose,
  onCopyEmail,
}: {
  onClose: () => void;
  onCopyEmail: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const whatsappUrl =
    contactLinks.find((c) => c.id === "whatsapp")?.href ?? "#contacto";

  const commands = useMemo<CommandItem[]>(() => {
    const scrollToSection = (id: string) => {
      onClose();
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const navigationItems: CommandItem[] = [
      {
        id: "nav-sobre-mi",
        group: "Navegación",
        title: "Ir a Sobre Mí",
        subtitle: "Perfil profesional, datos y enfoque",
        keywords: "sobre mi perfil bio about",
        icon: User,
        action: () => scrollToSection("sobre-mi"),
      },
      {
        id: "nav-experiencia",
        group: "Navegación",
        title: "Ir a Experiencia y Formación",
        subtitle: "Trayectoria en ISPEB, Freelance, Flacash y títulos",
        keywords: "experiencia formacion educacion ispeb flacash cv",
        icon: Briefcase,
        action: () => scrollToSection("experiencia"),
      },
      {
        id: "nav-skills",
        group: "Navegación",
        title: "Ir a Stack Técnico",
        subtitle: "Frontend, Backend PHP/MySQL, DevOps e Infraestructura IT",
        keywords: "stack skills competencias tecnologias react nextjs php mysql",
        icon: Code2,
        action: () => scrollToSection("skills"),
      },
      {
        id: "nav-proyectos",
        group: "Navegación",
        title: "Ir a Proyectos Destacados",
        subtitle: "Grid 2x2 con casos de estudio y capturas",
        keywords: "proyectos portfolio casos estudio",
        icon: Layers,
        action: () => scrollToSection("proyectos"),
      },
      {
        id: "nav-servicios",
        group: "Navegación",
        title: "Ir a Áreas de Aporte",
        subtitle: "Especialidades para equipos de ingeniería e IT",
        keywords: "areas aporte especialidades servicios",
        icon: Wrench,
        action: () => scrollToSection("servicios"),
      },
      {
        id: "nav-contacto",
        group: "Navegación",
        title: "Ir a Contacto",
        subtitle: "GitHub, WhatsApp y correo directo",
        keywords: "contacto email whatsapp github",
        icon: Compass,
        action: () => scrollToSection("contacto"),
      },
    ];

    const quickActions: CommandItem[] = [
      {
        id: "action-cv",
        group: "Acciones Rápidas",
        title: "Descargar CV (PDF)",
        subtitle: "cv_albert_rodriguez.pdf",
        keywords: "cv curriculum hoja vida pdf descargar",
        icon: Download,
        shortcut: "PDF",
        action: () => {
          const link = document.createElement("a");
          link.href = profileData.cvPath;
          link.download = "cv_albert_rodriguez.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: "action-email",
        group: "Acciones Rápidas",
        title: "Copiar Email",
        subtitle: profileData.email,
        keywords: "email correo copiar mail albertro023",
        icon: Copy,
        shortcut: "Copiar",
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-github",
        group: "Acciones Rápidas",
        title: "Abrir GitHub",
        subtitle: "github.com/albertrodrgzz",
        keywords: "github repositorios codigo perfil",
        icon: ExternalLink,
        shortcut: "↗",
        action: () => {
          window.open(profileData.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-whatsapp",
        group: "Acciones Rápidas",
        title: "Abrir WhatsApp",
        subtitle: profileData.phone,
        keywords: "whatsapp mensaje telefono contacto",
        icon: MessageCircle,
        shortcut: "↗",
        action: () => {
          window.open(whatsappUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = projectsData.map((project) => ({
      id: `project-${project.id}`,
      group: "Proyectos",
      title: project.title,
      subtitle: `${project.category} • ${project.subtitle}`,
      keywords: `${project.title} ${project.category} ${project.stack.join(" ")}`,
      icon: FolderGit2,
      shortcut: `${project.gallery.length} img`,
      action: () => {
        onClose();
        const section = document.getElementById("proyectos");
        section?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.dispatchEvent(
          new CustomEvent("open-project-modal", {
            detail: { projectId: project.id },
          }),
        );
      },
    }));

    return [...navigationItems, ...quickActions, ...projectItems];
  }, [onClose, onCopyEmail, whatsappUrl]);

  const filteredCommands = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commands;
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(term) ||
        cmd.subtitle.toLowerCase().includes(term) ||
        cmd.keywords.toLowerCase().includes(term) ||
        cmd.group.toLowerCase().includes(term),
    );
  }, [commands, query]);

  const safeActiveIndex =
    filteredCommands.length === 0
      ? -1
      : Math.min(activeIndex, filteredCommands.length - 1);

  const groupedCommands = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: filteredCommands.filter((cmd) => cmd.group === group),
    })).filter((entry) => entry.items.length > 0);
  }, [filteredCommands]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => inputRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (filteredCommands.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex(
          (prev) =>
            (prev - 1 + filteredCommands.length) % filteredCommands.length,
        );
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = filteredCommands[safeActiveIndex];
        selected?.action();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [filteredCommands, onClose, safeActiveIndex]);

  useEffect(() => {
    if (safeActiveIndex < 0) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-cmd-index="${safeActiveIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/75 px-3 pt-16 backdrop-blur-md sm:px-4 sm:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -8 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/95 shadow-2xl shadow-emerald-500/10"
      >
        {/* Buscador */}
        <div className="flex items-center gap-3 border-b border-neutral-800 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-emerald-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Buscar sección, proyecto o acción rápida..."
            aria-label="Buscar comando"
            className="w-full bg-transparent font-mono text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar paleta de comandos"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-neutral-800 bg-neutral-900 text-neutral-400 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Lista de comandos */}
        <div
          ref={listRef}
          className="max-h-[62vh] overflow-y-auto p-2 sm:max-h-[420px]"
        >
          {groupedCommands.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-xs text-neutral-400">
              No se encontraron comandos para &quot;{query}&quot;.
            </div>
          ) : (
            groupedCommands.map((group) => (
              <div key={group.group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  {group.group}
                </div>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((cmd) => {
                    const globalIndex = filteredCommands.indexOf(cmd);
                    const isActive = globalIndex === safeActiveIndex;
                    const Icon = cmd.icon;

                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        data-cmd-index={globalIndex}
                        onMouseEnter={() => setActiveIndex(globalIndex)}
                        onClick={cmd.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? "border border-emerald-500/40 bg-emerald-500/15 text-neutral-100"
                            : "border border-transparent text-neutral-300 hover:bg-neutral-900/80"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                              isActive
                                ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
                                : "border-neutral-800 bg-neutral-900 text-neutral-400"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="flex min-w-0 flex-col">
                            <span className="truncate font-mono text-xs font-semibold sm:text-sm">
                              {cmd.title}
                            </span>
                            <span className="truncate font-sans text-[11px] text-neutral-400">
                              {cmd.subtitle}
                            </span>
                          </div>
                        </div>

                        {cmd.shortcut && (
                          <span className="shrink-0 rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 font-mono text-[10px] text-neutral-400">
                            {cmd.shortcut}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer con atajos */}
        <div className="hidden items-center justify-between border-t border-neutral-800 bg-neutral-900/60 px-4 py-2 font-mono text-[11px] text-neutral-500 sm:flex">
          <div className="flex items-center gap-4">
            <span>↑↓ navegar</span>
            <span>↵ ejecutar</span>
            <span>esc cerrar</span>
          </div>
          <span className="text-emerald-400/80">~/albert/cmd</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(false);
    }
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    }

    function handleOpenEvent() {
      setIsOpen(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <CommandPaletteDialog
            onClose={handleClose}
            onCopyEmail={handleCopyEmail}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {emailCopied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-neutral-950/95 px-4 py-2.5 font-mono text-xs text-emerald-300 shadow-lg shadow-emerald-500/15 backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <Mail className="h-3.5 w-3.5 text-emerald-400" />
            <span>Email copiado: {profileData.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
