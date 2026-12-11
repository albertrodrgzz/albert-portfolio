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

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPipelineStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  summary: string;
  coverImage: string;
  gallery: ProjectGalleryItem[];
  metrics: ProjectMetric[];
  pipeline: ProjectPipelineStep[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary?: string;
  highlights: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  status: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ContactLink {
  id: "github" | "whatsapp" | "email" | "linkedin";
  title: string;
  subtitle: string;
  href: string;
  actionLabel: string;
  external: boolean;
  copyValue?: string;
}

export interface ContactSocialConfig {
  linkedin?: string;
}
