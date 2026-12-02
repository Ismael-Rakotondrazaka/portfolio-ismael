<template>
  <div class="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
    <h2 class="text-foreground text-2xl font-bold tracking-tight md:text-3xl">
      <slot />
    </h2>
    <ArrowLink v-if="linkTo && linkText" :to="linkTo">
      {{ linkText }}
    </ArrowLink>
  </div>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router';

defineProps<{ linkText?: string; linkTo?: RouteLocationRaw }>();
</script>
