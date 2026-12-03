<template>
  <li
    class="bg-muted/60 flex flex-col gap-4 rounded-lg border p-4 text-base lg:flex-row"
  >
    <div class="w-full shrink-0 lg:w-1/3">
      <ImagePlaceholder class="rounded-md" />
    </div>

    <div class="space-y-3">
      <component :is="headingTag" class="text-foreground text-lg font-bold">
        <LinkedNameText :name="name" :website="website" />
      </component>

      <p class="text-foreground/90">{{ context }}</p>

      <p class="text-foreground/90">
        <span class="font-semibold">{{ $t('experiences.highlightRole') }}</span>
        {{ role }}
      </p>

      <ul class="text-foreground/90 list-disc space-y-2 pl-5">
        <li v-for="bullet in bullets" :key="bullet">
          {{ bullet }}
        </li>
      </ul>

      <TechnoList :technos="technos" />
    </div>
  </li>
</template>

<script lang="ts" setup>
import type { ExperienceHighlight } from '~/utils/types/experiences';

withDefaults(
  defineProps<{ headingTag?: 'h3' | 'h4' } & ExperienceHighlight>(),
  { headingTag: 'h4' }
);
</script>
