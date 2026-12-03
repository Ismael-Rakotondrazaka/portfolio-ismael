<template>
  <PageSection id="experience">
    <SectionHeading>{{ $t('experiences.title') }}</SectionHeading>

    <ExperienceList :experiences="experiences" />
  </PageSection>
</template>

<script lang="ts" setup>
const { experiences } = useExperiences();
</script>
