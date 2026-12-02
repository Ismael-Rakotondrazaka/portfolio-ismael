<template>
  <ul>
    <ProjectItem
      v-for="(project, i) in projects"
      :key="project.id"
      v-motion="{
        initial: {
          scale: 0.7,
          opacity: 0,
        },
        enter: {
          scale: 1,
          opacity: 1,
          transition: {
            duration: 500,
          },
        },
      }"
      v-bind="project"
      :rank="i + 1"
      class="mb-10 last:mb-0 md:mb-16 lg:mb-20"
    />
  </ul>
</template>

<script lang="ts" setup>
import type { Project } from '~/utils/types/projects';

interface Props {
  projects?: Project[];
}

withDefaults(defineProps<Props>(), {
  projects: () => [],
});
</script>

<style scoped></style>
