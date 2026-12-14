import experiencesRaw from '~/assets/data/experiences.json';
import type { Experience, ExperienceData } from '~/utils';

const experiencesData: ExperienceData[] = experiencesRaw;

export const useExperiences = () => {
  const { t } = useI18n({ useScope: 'global' });

  const experiences = computed<Experience[]>(() =>
    experiencesData.map(experience => ({
      bullets: experience.bullets.map(bullet => ({
        project: bullet.project,
        text: t(bullet.text),
      })),
      company: experience.company,
      current: experience.end === null,
      highlights: experience.highlights?.map(highlight => ({
        bullets: highlight.bullets.map(bullet => t(bullet)),
        context: t(highlight.context),
        image: highlight.image && {
          ...highlight.image,
          alt: t(highlight.image.alt),
        },
        name: t(highlight.name),
        role: t(highlight.role),
        technos: highlight.technos,
        website: highlight.website,
      })),
      id: experience.id,
      location: t(experience.location),
      period: t(experience.period),
      post: t(experience.post),
      start: experience.start,
      summary: experience.summary && t(experience.summary),
      technos: experience.technos,
    }))
  );

  return { experiences };
};
