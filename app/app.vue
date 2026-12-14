<template>
  <div class="w-full">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <Toaster position="top-center" />
  </div>
</template>

<script lang="ts" setup>
import 'vue-sonner/style.css';

import { Toaster } from '@/components/ui/sonner';

const { locale, localeProperties, t } = useI18n({ useScope: 'global' });

const title = () => t('seo.title');
const description = () => t('nuxtSiteConfig.description');
const shareImage = () => `/card-${locale.value}.png`;
// Set here: the SEO module's defaults gave the English pages the French lang and og:locale.
const iso = () => localeProperties.value.language ?? 'fr-FR';

useSeoMeta({
  ogDescription: description,
  ogImage: shareImage,
  ogLocale: () => iso().replace('-', '_'),
  ogTitle: title,
  twitterCard: 'summary_large_image',
  twitterDescription: description,
  twitterImage: shareImage,
  twitterTitle: title,
});

useHead({
  htmlAttrs: { lang: iso },
  link: [
    {
      href: '/favicon.ico',
      rel: 'icon',
      type: 'image/x-icon',
    },
    {
      href: '/favicon.ico',
      rel: 'shortcut icon',
      type: 'image/x-icon',
    },
  ],
});
</script>

<style scoped></style>
