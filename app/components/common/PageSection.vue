<template>
  <section :id="id" class="scroll-mt-20 px-4 py-14 md:px-6 md:py-20">
    <div class="mx-auto w-full max-w-6xl">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
defineProps<{ id?: string }>();
</script>
