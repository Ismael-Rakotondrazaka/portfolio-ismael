<template>
  <div>
    <a
      href="#main-content"
      class="bg-primary text-primary-foreground sr-only z-50 rounded-md px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {{ $t('common.skipToContent') }}
    </a>
    <HeaderComponent />
    <main id="main-content" tabindex="-1" class="outline-none">
      <slot />
    </main>
    <FooterComponent />
  </div>
</template>
