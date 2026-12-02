<template>
  <NuxtLink
    :to="to"
    :target="external ? '_blank' : undefined"
    :external="external"
    class="text-primary inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
  >
    <span v-if="back" aria-hidden="true">←</span>
    <slot />
    <span v-if="!back" aria-hidden="true">{{ external ? '↗' : '→' }}</span>
  </NuxtLink>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router';

defineProps<{ back?: boolean; external?: boolean; to: RouteLocationRaw }>();
</script>
