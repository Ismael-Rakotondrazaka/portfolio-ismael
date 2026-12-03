<template>
  <PageSection>
    <PageHeader
      :label="$t('projects.page.label', projects.length)"
      :title="$t('projects.title')"
      :lead="$t('projects.page.lead')"
    />

    <ProjectGrid :projects="projects" title-tag="h2" />
  </PageSection>
</template>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'global' });
const { projects } = useProjects();

useSeoMeta({
  description: () => t('projects.page.seo.description'),
  ogDescription: () => t('projects.page.seo.description'),
  ogTitle: () => t('projects.title'),
  title: () => t('projects.title'),
});
</script>
