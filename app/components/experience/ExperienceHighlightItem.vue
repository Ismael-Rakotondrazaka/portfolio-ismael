<template>
  <li
    class="border-highlight text-primary flex flex-col gap-4 border-l-4 pl-4 text-base lg:flex-row"
  >
    <div class="w-full shrink-0 lg:w-1/3">
      <ImagePlaceholder />
    </div>

    <div class="space-y-3">
      <h4 class="text-lg font-bold">{{ name }}</h4>

      <p>{{ context }}</p>

      <p>
        <strong>{{ $t('experiences.highlightRole') }}</strong> {{ role }}
      </p>

      <ul class="list-disc space-y-2 pl-5">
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

defineProps<ExperienceHighlight>();
</script>
