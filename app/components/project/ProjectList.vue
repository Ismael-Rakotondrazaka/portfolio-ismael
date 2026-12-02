<template>
  <ul class="space-y-6">
    <ProjectItem
      v-for="project in projects"
      :key="project.id"
      v-bind="project"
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
