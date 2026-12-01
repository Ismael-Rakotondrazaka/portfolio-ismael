<template>
  <p
    class="border-highlight bg-highlight/30 text-primary mb-3 border-l-4 p-2 text-base"
  >
    {{ description }}
  </p>
</template>

<script lang="ts" setup>
defineProps<{ description: string }>();
</script>

<style scoped></style>
