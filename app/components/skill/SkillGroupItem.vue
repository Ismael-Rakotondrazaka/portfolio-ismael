<template>
  <div>
    <component :is="headingTag" class="text-foreground text-base font-bold">
      {{ group.title }}
    </component>
    <p v-if="!hideText" class="text-muted-foreground mt-1 text-sm">
      {{ group.text }}
    </p>
    <TechnoList class="mt-3" :technos="group.skills" />
  </div>
</template>

<script lang="ts" setup>
import type { SkillGroup } from '~/utils/types/skills';

defineProps<{
  group: SkillGroup;
  headingTag: 'h2' | 'h3';
  hideText?: boolean;
}>();
</script>
