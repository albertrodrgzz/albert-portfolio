"use client";

import { useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";
import type { ProjectDemoCredentials as ProjectDemoCredentialsType } from "@/types/portfolio";

interface ProjectDemoCredentialsProps {
  credentials: ProjectDemoCredentialsType;
}

export default function ProjectDemoCredentials({
  credentials,
}: ProjectDemoCredentialsProps) {
  const [copiedUser, setCopiedUser] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  async function copyText(text: string, isUser: boolean) {
    try {
      await navigator.clipboard.writeText(text);
      if (isUser) {
        setCopiedUser(true);
        setTimeout(() => setCopiedUser(false), 2000);
      } else {
        setCopiedPass(true);
        setTimeout(() => setCopiedPass(false), 2000);
      }
    } catch {
      // Fallback
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-2.5 sm:items-center">
        <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-400 sm:mt-0" />
        <div>
          <span className="block font-mono text-xs font-semibold text-neutral-200">
            {credentials.title}
          </span>
          <span className="block font-sans text-xs text-neutral-400">
            {credentials.subtitle}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-2.5 py-1 font-mono text-xs text-neutral-300">
          <span className="text-neutral-500">User:</span>
          <span className="text-emerald-400">{credentials.user}</span>
          <button
            type="button"
            onClick={() => copyText(credentials.user, true)}
            aria-label="Copiar usuario demo"
            className="ml-1 text-neutral-400 transition-colors hover:text-emerald-300"
          >
            {copiedUser ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-950 px-2.5 py-1 font-mono text-xs text-neutral-300">
          <span className="text-neutral-500">Pass:</span>
          <span className="text-emerald-400">{credentials.password}</span>
          <button
            type="button"
            onClick={() => copyText(credentials.password, false)}
            aria-label="Copiar contraseña demo"
            className="ml-1 text-neutral-400 transition-colors hover:text-emerald-300"
          >
            {copiedPass ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
