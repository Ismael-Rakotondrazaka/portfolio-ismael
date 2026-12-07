<template>
  <Card
    class="h-full gap-0 overflow-hidden py-0"
    :class="{
      'border-primary/30 from-primary/10 via-card to-card bg-linear-to-br':
        project.featured,
    }"
  >
    <div class="bg-muted aspect-video border-b">
      <NuxtImg
        v-if="cover"
        :src="cover.src"
        :alt="cover.alt"
        sizes="sm:100vw md:50vw lg:380px"
        class="h-full w-full object-cover object-top"
      />
      <ImagePlaceholder v-else class="h-full" />
    </div>

    <div class="flex flex-1 flex-col gap-3 p-6">
      <p class="text-muted-foreground text-sm font-medium">
        {{ project.caseStudy.role ?? project.context }}
      </p>
      <component
        :is="titleTag"
        class="text-foreground text-xl font-bold tracking-tight"
      >
        <NuxtLinkLocale
          :to="pageRoute"
          class="hover:text-primary"
          data-track="project_card_clicked"
          :data-track-project_name="project.id"
          data-track-link_type="title"
        >
          {{ project.name }}
        </NuxtLinkLocale>
      </component>
      <p class="text-foreground/90 text-base">{{ project.summary }}</p>
      <TechnoList :technos="project.technos" />
      <div class="mt-auto pt-2">
        <ArrowLink
          :to="pageRoute"
          data-track="project_card_clicked"
          :data-track-project_name="project.id"
          data-track-link_type="cta"
        >
          {{ $t('projects.card.cta') }}
          <span class="sr-only">: {{ project.name }}</span>
        </ArrowLink>
      </div>
    </div>
  </Card>
</template>

<script lang="ts" setup>
import type { Project } from '~/utils';

const props = withDefaults(
  defineProps<{ project: Project; titleTag?: 'h2' | 'h3' }>(),
  { titleTag: 'h3' }
);

const cover = computed(() => props.project.images[0]);
const pageRoute = computed(() => projectRoute(props.project.id));
</script>
