<template>
  <ul class="grid grid-cols-3 gap-4 md:grid-cols-4">
    <TechSkillItem
      v-for="skill in skills"
      :key="skill.title"
      v-bind="skill"
      class="w-full"
    />
  </ul>
</template>

<script lang="ts" setup>
import type { TechSkill } from '~/utils/types/skills';

interface Props {
  skills: TechSkill[];
}

defineProps<Props>();
</script>

<style scoped></style>
