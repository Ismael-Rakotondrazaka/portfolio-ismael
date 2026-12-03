import educationsRaw from '~/assets/data/educations.json';
import type { Education, EducationData } from '~/utils';

const educationsData: EducationData[] = educationsRaw;

export const useEducations = () => {
  const { t } = useI18n({ useScope: 'global' });

  const educations = computed<Education[]>(() =>
    educationsData.map(({ end, id, start }) => ({
      current: end === null,
      description: t(`educations.items.${id}.description`),
      id,
      location: t(`educations.items.${id}.location`),
      period: t(`educations.items.${id}.period`),
      start,
      title: t(`educations.items.${id}.title`),
    }))
  );

  return { educations };
};
