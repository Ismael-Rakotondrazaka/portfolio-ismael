<template>
  <ClientOnly>
    <Button
      variant="ghost"
      size="icon"
      :aria-label="
        isDark ? $t('header.colorMode.toLight') : $t('header.colorMode.toDark')
      "
      :title="
        isDark ? $t('header.colorMode.toLight') : $t('header.colorMode.toDark')
      "
      data-track="color_mode_toggled"
      @click="colorMode.preference = isDark ? 'light' : 'dark'"
    >
      <Icon
        :name="isDark ? 'mdi:white-balance-sunny' : 'mdi:weather-night'"
        size="1.25rem"
        aria-hidden="true"
      />
    </Button>

    <!-- Same size while the client knows the mode, so the header does not shift. -->
    <template #fallback>
      <span class="inline-block size-9" aria-hidden="true" />
    </template>
  </ClientOnly>
</template>

<script lang="ts" setup>
const colorMode = useColorMode();

const isDark = computed(() => colorMode.value === 'dark');
</script>
