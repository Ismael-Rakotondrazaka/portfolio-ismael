<template>
  <PageSection id="experience">
    <SectionHeading>{{ $t('experiences.title') }}</SectionHeading>

    <ExperienceList :experiences="experiences" />
  </PageSection>
</template>

<script lang="ts" setup>
import experiencesRaw from '~/assets/data/experiences.json';
import type { Experience } from '~/utils';

const { t } = useI18n({
  useScope: 'global',
});

const experiencesData: Experience[] = experiencesRaw;

const experiences: ComputedRef<Experience[]> = computed(() => {
  return experiencesData.map(experience => ({
    bullets: experience.bullets.map(bullet => ({
      project: bullet.project,
      text: t(bullet.text),
    })),
    company: experience.company,
    highlights: experience.highlights?.map(highlight => ({
      bullets: highlight.bullets.map(bullet => t(bullet)),
      context: t(highlight.context),
      name: t(highlight.name),
      role: t(highlight.role),
      technos: highlight.technos,
    })),
    location: t(experience.location),
    period: t(experience.period),
    post: t(experience.post),
    technos: experience.technos,
  }));
});
</script>

<style scoped></style>
