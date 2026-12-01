export type Experience = {
  bullets: ExperienceBullet[];
  company: LinkedName;
  highlights?: ExperienceHighlight[];
  location: string;
  period: string;
  post: string;
  technos: string[];
};

export type ExperienceBullet = {
  project?: LinkedName;
  text: string;
};

export type ExperienceHighlight = {
  bullets: string[];
  context: string;
  name: string;
  role: string;
  technos: string[];
};

export type LinkedName = {
  name: string;
  website?: string;
};
