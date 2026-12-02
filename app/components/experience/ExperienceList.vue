<template>
  <ul class="space-y-5">
    <ExperienceListItem
      v-for="(experience, i) in experiences"
      :key="i"
      v-bind="experience"
    />
  </ul>
</template>

<script lang="ts" setup>
import type { Experience } from '~/utils/types/experiences';

interface Props {
  experiences?: Experience[];
}

withDefaults(defineProps<Props>(), {
  experiences: () => [],
});
</script>

<style scoped></style>
