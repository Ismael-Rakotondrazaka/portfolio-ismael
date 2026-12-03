<template>
  <NuxtLink
    v-if="website"
    :to="website"
    target="_blank"
    :external="true"
    class="text-primary inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
  >
    {{ name }}
    <Icon name="mdi:web" size="1em" class="shrink-0" aria-hidden="true" />
  </NuxtLink>
  <span v-else class="font-semibold">{{ name }}</span>
</template>

<script lang="ts" setup>
import type { LinkedName } from '~/utils';

defineProps<LinkedName>();
</script>
