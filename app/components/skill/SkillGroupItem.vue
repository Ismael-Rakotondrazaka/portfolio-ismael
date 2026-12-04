<template>
  <div>
    <component :is="headingTag" class="text-foreground text-base font-bold">
      {{ group.title }}
    </component>
    <p class="text-muted-foreground mt-1 mb-3 text-sm">{{ group.text }}</p>
    <TechnoList :technos="group.skills" />
  </div>
</template>

<script lang="ts" setup>
import type { SkillGroup } from '~/utils/types/skills';

defineProps<{ group: SkillGroup; headingTag: 'h2' | 'h3' }>();
</script>
