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

// Flags shown on every page are served locally, so most pages make no call to flagcdn;
// the phone field's long country list still uses it.
const LOCAL_FLAGS = new Set(['fr', 'gb', 'mg']);

const flagUrl = computed(() => {
  const code = props.country.toLowerCase();
  return LOCAL_FLAGS.has(code)
    ? `/images/flags/${code}.png`
    : `https://flagcdn.com/w40/${code}.png`;
});
</script>
