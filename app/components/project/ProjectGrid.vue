<template>
  <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    <li v-for="project in projects" :key="project.id">
      <ProjectCard :project="project" :title-tag="titleTag" />
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { Project } from '~/utils';

defineProps<{ projects: Project[]; titleTag?: 'h2' | 'h3' }>();
</script>
