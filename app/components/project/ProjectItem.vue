<template>
  <li class="mx-auto w-full max-w-md md:max-w-lg lg:max-w-5xl">
    <Card>
      <CardContent>
        <div
          class="flex flex-wrap items-center justify-center gap-3 overflow-hidden lg:flex-nowrap"
          :class="[isOdd ? 'flex-row-reverse' : 'flex-row']"
        >
          <div
            class="max-h-80 w-full overflow-hidden rounded-lg object-cover md:max-h-112"
          >
            <img
              v-if="image && imageSizes"
              :src="imageSizes.src"
              :srcset="imageSizes.srcset"
              :sizes="imageSizes.sizes"
              :alt="image.alt"
            />
            <ImagePlaceholder v-else />
          </div>
          <div class="h-full w-full lg:w-2/3">
            <div class="mb-6">
              <h2 class="text-primary mb-1 text-xl font-bold">
                {{ rank }}. {{ name }}
              </h2>
              <p class="text-muted-foreground mb-3 text-sm">
                {{ context }} · {{ years }}
              </p>
              <ProjectDescription :description="description" />
              <ul class="text-primary mb-3 list-disc space-y-2 pl-5 text-base">
                <li v-for="bullet in bullets" :key="bullet">
                  {{ bullet }}
                </li>
              </ul>
              <TechnoList :technos="technos" />
            </div>
            <ButtonGroup class="w-full">
              <Button variant="default" class="flex-1" as-child>
                <NuxtLink
                  :href="source"
                  target="_blank"
                  class="text-base"
                  data-track="project_link_clicked"
                  :data-track-project_name="id"
                  data-track-link_type="source"
                >
                  <Icon name="mdi:code-tags" />
                  {{ $t('projects.source') }}
                </NuxtLink>
              </Button>
              <Button v-if="demo" variant="default" class="flex-1" as-child>
                <NuxtLink
                  :href="demo.url"
                  target="_blank"
                  class="text-base"
                  data-track="project_link_clicked"
                  :data-track-project_name="id"
                  data-track-link_type="demo"
                >
                  <Icon name="mdi:earth" />
                  {{ $t('projects.demo') }}
                </NuxtLink>
              </Button>
            </ButtonGroup>
            <p v-if="demo?.isSlow" class="text-muted-foreground mt-2 text-sm">
              {{ $t('projects.slowDemo') }}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  </li>
</template>

<script lang="ts" setup>
import { ButtonGroup } from '~/components/ui/button-group';
import type { Project } from '~/utils';

const props = defineProps<{ rank: number } & Project>();

const isOdd = computed(() => props.rank % 2 === 1);

const img = useImage();

const imageSizes = computed(
  () =>
    props.image && {
      ...img.getSizes(props.image.src, {
        sizes: 'sm:500px md:800px lg:100%',
      }),
      src: img(props.image.src),
    }
);
</script>

<style scoped></style>
