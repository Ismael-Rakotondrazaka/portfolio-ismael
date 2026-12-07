export interface SkillGroup {
  id: string;
  skills: string[];
  text: string;
  title: string;
}

export interface SpokenLanguage {
  /** ISO country code of the flag shown next to the language. */
  country: string;
  level: string;
  name: string;
}
