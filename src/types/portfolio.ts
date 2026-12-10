import type { LucideIcon } from "lucide-react";

export interface ProfileField {
  key: string;
  value: string | number | boolean;
  type: "string" | "number" | "boolean";
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  phone: string;
  cvPath: string;
  avatar: {
    src: string;
    alt: string;
  };
  fields: ProfileField[];
  bio: {
    comment: string;
    summary: string;
  };
}

export interface SkillItem {
  name: string;
  icon: LucideIcon;
  highlight: string;
}

export interface SkillCategory {
  category: string;
  icon: LucideIcon;
  description: string;
  skills: SkillItem[];
}

export interface ProjectStatusBadge {
  label: string;
  variant: "production" | "institution" | "commercial";
  pulse?: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  color: string;
}

export interface ProjectPipelineStep {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectCapability {
  title: string;
  description: string;
  icon: LucideIcon;
  badge: string;
}

export interface ProjectDemoCredentials {
  title: string;
  subtitle: string;
  user: string;
  password: string;
}

export interface ProjectCaseStudy {
  id: string;
  terminalHost: string;
  badges: ProjectStatusBadge[];
  platformLabel: string;
  architectureLabel: string;
  title: string;
  summary: {
    prefix: string;
    highlight: string;
    suffix: string;
  };
  metrics: ProjectMetric[];
  pipelineTitle: string;
  pipelineStatusLabel: string;
  pipeline: ProjectPipelineStep[];
  capabilities: ProjectCapability[];
  techStack: string[];
  demoCredentials?: ProjectDemoCredentials;
  demoUrl?: string;
  demoLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  image?: string;
  imageAlt?: string;
  institutionalLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ContactLink {
  id: "github" | "whatsapp" | "email";
  title: string;
  subtitle: string;
  href: string;
  actionLabel: string;
  external: boolean;
  copyValue?: string;
}
