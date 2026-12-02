export interface SkillGroup {
  skills: TechSkill[];
  title: string;
}

export interface SpokenLanguage {
  level: string;
  name: string;
}

export interface TechSkill {
  bgColor: string;
  color: string;
  iconName?: string;
  title: string;
}
