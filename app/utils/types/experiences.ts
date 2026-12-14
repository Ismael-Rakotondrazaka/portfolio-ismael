import type { ProjectImage } from './projects';

export type Experience = {
  bullets: ExperienceBullet[];
  company: LinkedName;
  current: boolean;
  highlights?: ExperienceHighlight[];
  id: string;
  location: string;
  period: string;
  post: string;
  start: string;
  /** One line for the home page. */
  summary?: string;
  technos: string[];
};

export type ExperienceBullet = {
  project?: LinkedName;
  text: string;
};

/** Shape of the JSON data: texts are i18n keys, dates are YYYY-MM and a null end means ongoing. */
export type ExperienceData = {
  end: null | string;
} & Omit<Experience, 'current'>;

export type ExperienceHighlight = {
  bullets: string[];
  context: string;
  /** A screen of the product, opened full screen on click. */
  image?: ProjectImage;
  name: string;
  role: string;
  technos: string[];
  website?: string;
};

export type LinkedName = {
  name: string;
  website?: string;
};
