<template>
  <li>
    <Card class="overflow-hidden py-0">
      <div class="grid gap-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div class="bg-muted border-b lg:border-r lg:border-b-0">
          <img
            v-if="image && imageSizes"
            class="h-full max-h-96 w-full object-cover"
            :src="imageSizes.src"
            :srcset="imageSizes.srcset"
            :sizes="imageSizes.sizes"
            :alt="image.alt"
          />
          <ImagePlaceholder v-else class="lg:aspect-auto lg:h-full" />
        </div>

        <div class="flex flex-col gap-4 p-6 md:p-8">
          <div>
            <p class="text-muted-foreground mb-1 text-sm font-medium">
              {{ context }} · {{ years }}
            </p>
            <h3 class="text-foreground text-2xl font-bold tracking-tight">
              {{ name }}
            </h3>
          </div>

          <ProjectDescription :description="description" />

          <ul class="text-foreground/90 list-disc space-y-2 pl-5 text-base">
            <li v-for="bullet in bullets" :key="bullet">
              {{ bullet }}
            </li>
          </ul>

          <TechnoList :technos="technos" />

          <div class="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2">
            <ArrowLink
              :to="source"
              external
              data-track="project_link_clicked"
              :data-track-project_name="id"
              data-track-link_type="source"
            >
              {{ $t('projects.source') }}
            </ArrowLink>
            <ArrowLink
              v-if="demo"
              :to="demo"
              external
              data-track="project_link_clicked"
              :data-track-project_name="id"
              data-track-link_type="demo"
            >
              {{ $t('projects.demo') }}
            </ArrowLink>
          </div>
        </div>
      </div>
    </Card>
  </li>
</template>

<script lang="ts" setup>
import type { Project } from '~/utils/types/projects';

const props = defineProps<Project>();

const img = useImage();

const imageSizes = computed(
  () =>
    props.image && {
      ...img.getSizes(props.image.src, {
        sizes: 'sm:500px md:800px lg:100%',
      }),
      src: img(props.image.src),
    }
);
</script>

<style scoped></style>
