<template>
  <li
    class="group hover:bg-primary! relative inline-block rounded-md p-1 transition-all hover:text-white! lg:p-3"
    :style="{
      backgroundColor: bgColor,
      color: color,
    }"
  >
    <div class="flex h-full flex-col items-center justify-center">
      <Icon v-if="iconName" :size="iconWidth" :name="iconName" />

      <span
        class="w-full text-center text-base group-hover:text-white! lg:text-lg"
        :class="{ 'font-bold lg:text-2xl': !iconName }"
        :style="{
          color: color,
        }"
      >
        {{ title }}
      </span>
    </div>
  </li>
</template>

<script lang="ts" setup>
import { useWindowSize } from '@vueuse/core';

import type { TechSkill } from '~/utils/types/skills';

defineProps<TechSkill>();

const { width } = useWindowSize();
const isMobileOrTablet = computed(() => width.value <= 1280);

const iconWidth = computed(() => (isMobileOrTablet.value ? '2rem' : '5rem'));
</script>

<style scoped></style>
