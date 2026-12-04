<template>
  <div>
    <WelcomeSection />

    <HomeTagline />

    <ProjectsSection />

    <ExperienceSection />

    <SkillsSection />

    <AboutSection />

    <ContactBand />
  </div>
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
