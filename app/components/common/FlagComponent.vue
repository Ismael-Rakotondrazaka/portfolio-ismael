<template>
  <span class="bg-foreground/20 flex h-4 w-6 overflow-hidden rounded-sm">
    <img v-if="country" :src="flagUrl" alt="" />
  </span>
</template>

<script lang="ts" setup>
interface Props {
  country: string;
}

const props = defineProps<Props>();

const flagUrl = computed(() => {
  return `https://flagcdn.com/w40/${props.country.toLowerCase()}.png`;
});
</script>
