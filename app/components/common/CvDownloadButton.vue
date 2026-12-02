<template>
  <Button variant="outline" as-child>
    <NuxtLink :to="url" target="_blank" :external="true" class="text-nowrap">
      <Icon name="mdi:file-pdf" aria-hidden="true" />
      {{ $t('cv.download') }}
      <span class="sr-only">{{ $t('cv.opensInNewTab') }}</span>
    </NuxtLink>
  </Button>
</template>

<script lang="ts" setup>
defineProps<{ url: string }>();
</script>
