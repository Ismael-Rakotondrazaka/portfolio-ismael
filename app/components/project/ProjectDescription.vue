<template>
  <p class="text-foreground/90 mb-4 text-lg leading-relaxed">
    {{ description }}
  </p>
</template>

<script lang="ts" setup>
defineProps<{ description: string }>();
</script>

<style scoped></style>
