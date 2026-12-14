<template>
  <PageSection id="experience">
    <SectionHeading
      :link-to="{ name: 'career' }"
      :link-text="$t('home.experience.link')"
    >
      {{ $t('home.experience.title') }}
    </SectionHeading>

    <ul class="bg-card divide-y rounded-lg border">
      <li
        v-for="experience in recentExperiences"
        :key="experience.id"
        class="grid gap-1 p-5 md:grid-cols-[14rem_1fr] md:gap-6"
      >
        <p class="text-muted-foreground text-sm font-medium md:pt-0.5">
          {{ experience.period }}
        </p>
        <div>
          <h3 class="text-foreground text-lg font-bold">
            {{ experience.post }}
          </h3>
          <p class="text-muted-foreground">{{ experience.company.name }}</p>
          <p v-if="experience.summary" class="text-foreground/90 mt-2">
            {{ experience.summary }}
          </p>
        </div>
      </li>
    </ul>
  </PageSection>
</template>

<script lang="ts" setup>
const { experiences } = useExperiences();

const recentExperiences = computed(() =>
  [...experiences.value]
    .sort((a, b) => b.start.localeCompare(a.start))
    .slice(0, 3)
);
</script>
