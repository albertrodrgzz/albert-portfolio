"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import SectionHeading from "@/components/SectionHeading";
import { contactLinks } from "@/data/contact";
import type { ContactLink } from "@/types/portfolio";

const cardClass =
  "group relative flex flex-col items-center justify-between gap-3 overflow-hidden rounded-lg border border-neutral-800 bg-white/5 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/50 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function renderContactIcon(id: ContactLink["id"]) {
  if (id === "github") {
    return <GithubIcon className="h-7 w-7" />;
  }
  if (id === "linkedin") {
    return <LinkedinIcon className="h-7 w-7" />;
  }
  return <MessageCircle className="h-7 w-7" />;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contacto"
      className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="06"
          command="./contacto --centro-de-enlaces"
          title="Contacto"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {contactLinks.map((link) => {
            if (link.copyValue) {
              const emailValue = link.copyValue;
              return (
                <motion.div
                  key={link.id}
                  variants={item}
                  className={cardClass}
                >
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(emailValue)}
                    aria-label="Copiar correo electrónico"
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-all duration-300 hover:scale-105 hover:bg-emerald-500/20"
                  >
                    {copied ? (
                      <Check className="h-7 w-7 text-emerald-300" />
                    ) : (
                      <Copy className="h-7 w-7" />
                    )}
                  </button>
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-semibold text-neutral-100">
                      {copied ? "¡Copiado!" : link.title}
                    </span>
                    <span className="max-w-full truncate font-mono text-xs text-neutral-300">
                      {link.subtitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(emailValue)}
                      className="text-emerald-400 hover:underline"
                    >
                      {copied ? "En portapapeles" : "./copiar"}
                    </button>
                    <span className="text-neutral-500">|</span>
                    <a
                      href={link.href}
                      className="text-neutral-300 hover:text-emerald-400 hover:underline"
                    >
                      {link.actionLabel}
                    </a>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={link.id}
                variants={item}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={cardClass}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-500/20">
                  {renderContactIcon(link.id)}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-base font-semibold text-neutral-100">
                    {link.title}
                  </span>
                  <span className="font-sans text-xs text-neutral-400">
                    {link.subtitle}
                  </span>
                </div>
                <span className="font-mono text-xs text-emerald-400/90 group-hover:underline">
                  {link.actionLabel}
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
