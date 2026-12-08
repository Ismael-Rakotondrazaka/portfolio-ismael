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

const { locale, t } = useI18n({ useScope: 'global' });

const title = () => t('seo.title');
const description = () => t('nuxtSiteConfig.description');
const shareImage = () => `/card-${locale.value}.png`;

useSeoMeta({
  ogDescription: description,
  ogImage: shareImage,
  ogTitle: title,
  twitterCard: 'summary_large_image',
  twitterDescription: description,
  twitterImage: shareImage,
  twitterTitle: title,
});

useHead({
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
