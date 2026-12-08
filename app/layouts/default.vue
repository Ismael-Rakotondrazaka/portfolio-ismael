<template>
  <div>
    <a
      href="#main-content"
      class="bg-navy text-navy-foreground sr-only z-50 rounded-md px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {{ $t('common.skipToContent') }}
    </a>
    <HeaderComponent />
    <main id="main-content" tabindex="-1" class="outline-none">
      <slot />

      <ContactBand v-if="showContactBand" />
    </main>
    <FooterComponent />
  </div>
</template>

<script lang="ts" setup>
const route = useRoute();
const getRouteBaseName = useRouteBaseName();

// The contact page is the contact itself; the legal notice is not a place to pitch.
const showContactBand = computed(
  () => !['contact', 'legal'].includes(String(getRouteBaseName(route) ?? ''))
);
</script>
