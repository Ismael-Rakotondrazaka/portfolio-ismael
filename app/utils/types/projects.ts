/** A project with every text resolved for the current locale. */
export interface Project {
  caseStudy: ProjectCaseStudy;
  context: string;
  demo?: string;
  featured: boolean;
  /** Also the URL slug of the project page. */
  id: string;
  /** The first image is the cover; the others are the desktop screenshots. */
  images: ProjectImage[];
  /** Phone screens, shown in a row at the top of the project page instead of the cover. */
  mobileImages?: ProjectImage[];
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
  /** Role, shown above the title, e.g. "Design, development and deployment". */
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
  /** Pixel size of the file, needed by the full-screen viewer. */
  height: number;
  src: string;
  width: number;
}
