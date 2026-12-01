export interface Project {
  bullets: string[];
  context: string;
  demo?: ProjectDemo;
  description: string;
  id: string;
  image?: ProjectImage;
  name: string;
  source: string;
  technos: string[];
  years: string;
}

/** Shape of the JSON data, where every text is an i18n key. */
export interface ProjectData extends Omit<Project, 'years'> {
  endYear: null | number;
  startYear: number;
}

export interface ProjectDemo {
  isSlow?: boolean;
  url: string;
}

export interface ProjectImage {
  alt: string;
  src: string;
}
