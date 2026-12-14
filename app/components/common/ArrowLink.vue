<template>
  <component
    :is="external ? NuxtLink : NuxtLinkLocale"
    :to="to"
    :target="external ? '_blank' : undefined"
    :external="external"
    class="group text-primary inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
  >
    <Icon
      v-if="back"
      name="mdi:arrow-left"
      size="1rem"
      class="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
      aria-hidden="true"
    />
    <slot />
    <Icon
      v-if="!back"
      :name="external ? 'mdi:arrow-top-right' : 'mdi:arrow-right'"
      size="1rem"
      class="motion-safe:transition-transform"
      :class="
        external
          ? 'motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
          : 'motion-safe:group-hover:translate-x-0.5'
      "
      aria-hidden="true"
    />
  </component>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router';

import { NuxtLink, NuxtLinkLocale } from '#components';

defineProps<{ back?: boolean; external?: boolean; to: RouteLocationRaw }>();
</script>
