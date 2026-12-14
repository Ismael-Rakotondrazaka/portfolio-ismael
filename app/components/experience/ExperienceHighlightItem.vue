<template>
  <li
    class="bg-muted/60 flex flex-col gap-4 rounded-lg border p-4 text-base lg:flex-row"
  >
    <div ref="gallery" class="w-full shrink-0 lg:w-1/3">
      <a
        v-if="image"
        :href="img(image.src, { format: 'webp' })"
        :data-pswp-width="image.width"
        :data-pswp-height="image.height"
        target="_blank"
        class="block rounded-md"
      >
        <NuxtImg
          :src="image.src"
          :alt="image.alt"
          :width="image.width"
          :height="image.height"
          sizes="sm:100vw lg:33vw"
          format="webp"
          loading="lazy"
          class="w-full rounded-md border"
        />
      </a>
      <ImagePlaceholder v-else class="rounded-md" />
    </div>

    <div class="space-y-3">
      <component :is="headingTag" class="text-foreground text-lg font-bold">
        <LinkedNameText :name="name" :website="website" />
      </component>

      <p class="text-foreground/90">{{ context }}</p>

      <p class="text-foreground/90">
        <span class="font-semibold">{{ $t('experiences.highlightRole') }}</span>
        {{ role }}
      </p>

      <ul class="text-foreground/90 list-disc space-y-2 pl-5">
        <li v-for="bullet in bullets" :key="bullet">
          {{ bullet }}
        </li>
      </ul>

      <TechnoList :technos="technos" />
    </div>
  </li>
</template>

<script lang="ts" setup>
import type { ExperienceHighlight } from '~/utils/types/experiences';

const img = useImage();
const gallery = useTemplateRef<HTMLElement>('gallery');
useLightbox(gallery);

withDefaults(
  defineProps<{ headingTag?: 'h3' | 'h4' } & ExperienceHighlight>(),
  { headingTag: 'h4' }
);
</script>
