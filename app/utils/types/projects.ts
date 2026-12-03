/** A project with every text resolved for the current locale. */
export interface Project {
  caseStudy: ProjectCaseStudy;
  context: string;
  demo?: string;
  featured: boolean;
  /** Also the URL slug of the project page. */
  id: string;
  images: ProjectImage[];
  name: string;
  source: string;
  summary: string;
  technos: string[];
  years: string;
}

export interface ProjectCaseStudy {
  context?: string;
  howItWorks?: ProjectStep[];
  result?: string;
  whatIDid: string[];
}

/** Shape of the JSON data, where every text is an i18n key. */
export interface ProjectData extends Omit<Project, 'years'> {
  endYear: null | number;
  startYear: number;
}

export interface ProjectImage {
  alt: string;
  src: string;
}

export interface ProjectStep {
  note: string;
  title: string;
}
