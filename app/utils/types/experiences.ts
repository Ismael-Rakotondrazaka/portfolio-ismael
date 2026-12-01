export type Experience = {
  bullets: ExperienceBullet[];
  company: LinkedName;
  location: string;
  period: string;
  post: string;
  technos: string[];
};

export type ExperienceBullet = {
  project?: LinkedName;
  text: string;
};

export type LinkedName = {
  name: string;
  website?: string;
};
