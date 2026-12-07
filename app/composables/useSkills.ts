import rawSkillGroups from '~/assets/data/skills.json';
import type { SkillGroup, SpokenLanguage } from '~/utils/types/skills';

const skillGroupsData: SkillGroup[] = rawSkillGroups;

export const useSkills = () => {
  const { rt, t, tm } = useI18n({ useScope: 'global' });

  const skillGroups = computed<SkillGroup[]>(() =>
    skillGroupsData.map(group => ({
      id: group.id,
      skills: group.skills,
      text: t(group.text),
      title: t(group.title),
    }))
  );

  const languages = computed<SpokenLanguage[]>(() =>
    (tm('skills.languages.list') as SpokenLanguage[]).map(language => ({
      country: rt(language.country),
      level: rt(language.level),
      name: rt(language.name),
    }))
  );

  return { languages, skillGroups };
};
