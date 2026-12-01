<template>
  <div
    id="experience"
    class="relative flex min-h-screen flex-row items-center justify-center py-20"
  >
    <div
      class="absolute right-[20%] bottom-[1%] w-7 md:w-12 lg:right-auto lg:left-[20%] lg:w-20"
    >
      <Icon
        name="mdi:medal"
        class="text-highlight text-3xl hover:animate-bounce md:text-5xl"
      />
    </div>

    <div class="absolute top-[10%] left-[50%] w-7 md:w-12 lg:w-20">
      <Icon
        name="mdi:briefcase"
        class="text-highlight text-3xl hover:animate-bounce md:text-5xl"
      />
    </div>

    <div
      class="absolute top-[40%] left-[3%] w-7 md:w-12 lg:right-[3%] lg:left-auto lg:w-20"
    >
      <Icon
        name="mdi:chart-line"
        class="text-highlight text-3xl hover:animate-ping md:text-5xl"
      />
    </div>

    <div class="w-full max-w-5xl">
      <div class="mx-auto w-full max-w-5xl">
        <SectionTitle>
          {{ $t('experiences.title') }}
        </SectionTitle>
      </div>

      <ExperienceList :experiences="experiences" />
    </div>
  </div>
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
