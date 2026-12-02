<template>
  <span class="bg-foreground/20 flex h-4 w-6 overflow-hidden rounded-sm">
    <img
      v-if="country && !hasError"
      :src="flagUrl"
      alt=""
      @error="hasError = true"
    />
  </span>
</template>

<script lang="ts" setup>
interface Props {
  country: string;
}

const props = defineProps<Props>();

// flagcdn has no image for a few territories (e.g. Ascension, Tristan da Cunha).
const hasError = ref(false);
watch(
  () => props.country,
  () => (hasError.value = false)
);

const flagUrl = computed(() => {
  return `https://flagcdn.com/w40/${props.country.toLowerCase()}.png`;
});
</script>
