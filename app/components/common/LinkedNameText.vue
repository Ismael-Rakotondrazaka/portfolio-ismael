<template>
  <NuxtLink
    v-if="website"
    :to="website"
    target="_blank"
    :external="true"
    class="text-primary font-semibold underline-offset-4 hover:underline"
  >
    {{ name }}
  </NuxtLink>
  <span v-else class="font-semibold">{{ name }}</span>
</template>

<script lang="ts" setup>
import type { LinkedName } from '~/utils';

defineProps<LinkedName>();
</script>
