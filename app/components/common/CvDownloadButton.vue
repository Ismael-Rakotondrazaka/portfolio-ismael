<template>
  <Button variant="outline" :size="size" as-child>
    <NuxtLink :to="url" target="_blank" :external="true" class="text-nowrap">
      <Icon name="mdi:file-pdf" aria-hidden="true" />
      {{ $t('cv.download') }}
      <span class="sr-only">{{ $t('cv.opensInNewTab') }}</span>
    </NuxtLink>
  </Button>
</template>

<script lang="ts" setup>
import type { ButtonVariants } from '~/components/ui/button';

defineProps<{ size?: ButtonVariants['size']; url: string }>();
</script>
