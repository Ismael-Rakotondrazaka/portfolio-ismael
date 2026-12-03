<template>
  <PageSection>
    <PageHeader
      :title="$t('experiences.title')"
      :lead="$t('experiences.page.lead')"
    />

    <ol
      class="md:before:bg-border relative space-y-8 md:before:absolute md:before:inset-y-2 md:before:left-[calc(10rem-0.5px)] md:before:w-px"
    >
      <TimelineItem v-for="entry in entries" :key="entry.id" :entry="entry" />
    </ol>
  </PageSection>
</template>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'global' });
const { entries } = useTimeline();

useSeoMeta({
  description: () => t('experiences.page.seo.description'),
  ogDescription: () => t('experiences.page.seo.description'),
  ogTitle: () => t('experiences.title'),
  title: () => t('experiences.title'),
});
</script>
