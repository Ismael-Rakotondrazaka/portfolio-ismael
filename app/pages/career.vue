<template>
  <PageSection>
    <PageHeader
      :title="$t('experiences.page.title')"
      :lead="$t('experiences.page.lead')"
    />

    <div
      role="group"
      :aria-label="$t('experiences.page.filters.label')"
      class="mb-10 flex flex-wrap gap-2"
    >
      <button
        v-for="option in filterOptions"
        :key="option.value"
        type="button"
        :aria-pressed="filter === option.value"
        class="rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
        :class="
          filter === option.value
            ? 'bg-primary text-primary-foreground border-primary'
            : 'bg-card text-foreground hover:border-primary/40 hover:text-primary'
        "
        data-track="career_filter_clicked"
        :data-track-filter="option.value"
        @click="filter = option.value"
      >
        {{ option.label }} ({{ option.count }})
      </button>
    </div>

    <ol
      class="md:before:bg-border relative space-y-8 md:before:absolute md:before:inset-y-2 md:before:left-[calc(10rem-0.5px)] md:before:w-px"
    >
      <TimelineItem
        v-for="entry in visibleEntries"
        :key="entry.id"
        :entry="entry"
      />
    </ol>
  </PageSection>
</template>

<script lang="ts" setup>
import type { TimelineEntry } from '~/utils';

type Filter = 'all' | TimelineEntry['kind'];

const { t } = useI18n({ useScope: 'global' });
const { entries } = useTimeline();

const filter = ref<Filter>('all');

const visibleEntries = computed(() =>
  filter.value === 'all'
    ? entries.value
    : entries.value.filter(entry => entry.kind === filter.value)
);

const filterOptions = computed(() =>
  (['all', 'work', 'education'] as const).map(value => ({
    count:
      value === 'all'
        ? entries.value.length
        : entries.value.filter(entry => entry.kind === value).length,
    label: t(`experiences.page.filters.${value}`),
    value,
  }))
);

useSeoMeta({
  description: () => t('experiences.page.seo.description'),
  ogDescription: () => t('experiences.page.seo.description'),
  ogTitle: () => t('experiences.page.title'),
  title: () => t('experiences.page.title'),
});
</script>
