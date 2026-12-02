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

const { t } = useI18n({ useScope: 'global' });

const title = () => t('seo.title');
const description = () => t('nuxtSiteConfig.description');

useSeoMeta({
  ogDescription: description,
  ogImage: '/card-rakotondrazaka-fitia-ismael.png',
  ogTitle: title,
  twitterCard: 'summary_large_image',
  twitterDescription: description,
  twitterImage: '/card-rakotondrazaka-fitia-ismael.png',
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
