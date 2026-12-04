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

/** Product, role and technical details are kept apart: the first two are for any reader, the last for developers. */
export interface ProjectCaseStudy {
  features?: string[];
  overview?: string;
  /** My responsibilities, each starting with a verb. */
  responsibilities?: string[];
  /** Role and team size, shown above the title, e.g. "Design and development · solo". */
  role?: string;
  technical: string[];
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
