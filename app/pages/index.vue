<template>
  <main class="min-h-screen">
    <WelcomeSection />

    <ExperienceSection />

    <ProjectsSection />

    <SkillsSection />

    <AboutSection />

    <EducationSection />
  </main>
</template>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'global' });

// The title already contains the name, so skip the "| site name" template.
useHead({
  title: () => t('seo.title'),
  titleTemplate: '%s',
});
</script>

<style lang="css" scoped></style>
