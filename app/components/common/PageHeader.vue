<template>
  <header class="mb-10 max-w-3xl md:mb-14">
    <p v-if="label" class="text-muted-foreground mb-3 text-sm font-medium">
      {{ label }}
    </p>
    <h1
      class="text-foreground text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl"
    >
      {{ title }}
    </h1>
    <p
      v-if="lead"
      class="text-muted-foreground mt-5 text-lg leading-relaxed md:text-xl"
    >
      {{ lead }}
    </p>
  </header>
</template>

<script lang="ts" setup>
defineProps<{ label?: string; lead?: string; title: string }>();
</script>
