import type { LucideIcon } from "lucide-react";

export type LinkItem = {
  label: string;
  href: string;
};

export type ResearchTheme = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  methods: string[];
  questions: string[];
  keywords: string[];
  route: string;
  icon?: LucideIcon;
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: "Journal" | "Conference" | "Preprint" | "Under Review" | "In Preparation";
  status: string;
  abstract: string;
  keywords: string[];
  doi?: string;
  pdf?: string;
  code?: string;
  bibtex: string;
};

export type Project = {
  id: string;
  title: string;
  category: "Experiment" | "CFD" | "Code" | "Propulsion" | "Diagnostics" | "Systems";
  summary: string;
  objective: string;
  methods: string[];
  tools: string[];
  inputData: string[];
  outputData: string[];
  keyResults: string[];
  figureLabel: string;
  repository?: string;
  relatedPublication?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  readingTime: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  caption: string;
  label: string;
};

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
};

export type ExperimentSubsystem = {
  subsystem: string;
  components: string;
  purpose: string;
  notes: string;
};

export type TeachingItem = {
  title: string;
  type: string;
  topics: string[];
  description: string;
};

export type RepositoryItem = {
  name: string;
  description: string;
  language: string;
  purpose: string;
  algorithms: string[];
  install: string;
  example: string;
  github: string;
  docs: string;
  license: string;
};
