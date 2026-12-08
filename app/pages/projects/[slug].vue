<template>
  <div
    v-if="project"
    class="lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] xl:grid-cols-[minmax(0,1fr)_30rem]"
  >
    <aside
      class="bg-card border-b lg:sticky lg:top-16 lg:col-start-2 lg:row-start-1 lg:flex lg:h-[calc(100dvh-4rem)] lg:flex-col lg:border-b-0 lg:border-l"
    >
      <div class="border-b px-4 py-3 md:px-5">
        <ArrowLink :to="{ name: 'projects' }" back>
          {{ $t('projects.detail.back') }}
        </ArrowLink>
      </div>

      <div class="space-y-8 px-4 py-6 md:px-5 lg:flex-1 lg:overflow-y-auto">
        <div>
          <p class="text-muted-foreground mb-2 text-sm font-medium">
            {{
              [project.caseStudy.role, project.context, project.years]
                .filter(Boolean)
                .join(' · ')
            }}
          </p>
          <h1
            class="text-foreground text-4xl leading-tight font-extrabold tracking-tight"
          >
            {{ project.name }}
          </h1>
          <p class="text-muted-foreground mt-4 text-lg leading-relaxed">
            {{ project.summary }}
          </p>
          <TechnoList class="mt-5" :technos="project.technos" />
          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button v-if="project.demo" as-child size="lg">
              <NuxtLink
                :to="project.demo"
                target="_blank"
                external
                data-track="project_link_clicked"
                :data-track-project_name="project.id"
                data-track-link_type="demo"
              >
                {{ $t('projects.demo') }}
                <Icon
                  name="mdi:arrow-top-right"
                  size="1rem"
                  aria-hidden="true"
                />
                <span class="sr-only">{{ $t('common.newTab') }}</span>
              </NuxtLink>
            </Button>
            <Button as-child size="lg" variant="outline">
              <NuxtLink
                :to="project.source"
                target="_blank"
                external
                data-track="project_link_clicked"
                :data-track-project_name="project.id"
                data-track-link_type="source"
              >
                <Icon name="mdi:github" size="1.125rem" aria-hidden="true" />
                {{ $t('projects.source') }}
                <span class="sr-only">{{ $t('common.newTab') }}</span>
              </NuxtLink>
            </Button>
          </div>
        </div>

        <section
          v-if="
            project.caseStudy.overview || project.caseStudy.features?.length
          "
        >
          <h2 class="text-foreground mb-3 text-xl font-bold tracking-tight">
            {{ $t('projects.detail.overview') }}
          </h2>
          <p
            v-if="project.caseStudy.overview"
            class="text-foreground/90 leading-relaxed"
          >
            {{ project.caseStudy.overview }}
          </p>
          <ul
            v-if="project.caseStudy.features?.length"
            class="text-foreground/90 mt-4 list-disc space-y-1.5 pl-5 leading-relaxed"
          >
            <li v-for="feature in project.caseStudy.features" :key="feature">
              {{ feature }}
            </li>
          </ul>
        </section>

        <section v-if="project.caseStudy.responsibilities?.length">
          <h2 class="text-foreground mb-3 text-xl font-bold tracking-tight">
            {{ $t('projects.detail.responsibilities') }}
          </h2>
          <ol class="space-y-2">
            <li
              v-for="(item, i) in project.caseStudy.responsibilities"
              :key="item"
              class="bg-background flex gap-3 rounded-lg border p-3"
            >
              <span class="text-primary font-bold tabular-nums">{{
                i + 1
              }}</span>
              <span class="text-foreground/90">{{ item }}</span>
            </li>
          </ol>
        </section>

        <section v-if="project.caseStudy.technical.length">
          <h2 class="text-foreground mb-3 text-xl font-bold tracking-tight">
            {{ $t('projects.detail.technical') }}
          </h2>
          <ul
            class="text-muted-foreground list-disc space-y-1.5 pl-5 text-sm leading-relaxed"
          >
            <li v-for="item in project.caseStudy.technical" :key="item">
              {{ item }}
            </li>
          </ul>
        </section>
      </div>

      <nav
        :aria-label="$t('projects.detail.otherProjects')"
        class="grid grid-cols-2 gap-2 border-t px-4 py-3 md:px-5"
      >
        <NuxtLinkLocale
          v-if="previous"
          :to="projectRoute(previous.id)"
          class="group bg-background hover:border-primary/40 min-w-0 rounded-md border px-3 py-2"
        >
          <span
            class="text-muted-foreground flex items-center gap-1 text-xs font-medium"
          >
            <Icon
              name="mdi:arrow-left"
              size="0.875rem"
              class="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {{ $t('projects.detail.previous') }}
          </span>
          <span class="text-foreground block truncate text-sm font-bold">
            {{ previous.name }}
          </span>
        </NuxtLinkLocale>
        <NuxtLinkLocale
          v-if="next"
          :to="projectRoute(next.id)"
          class="group bg-background hover:border-primary/40 col-start-2 min-w-0 rounded-md border px-3 py-2 text-right"
        >
          <span
            class="text-muted-foreground flex items-center justify-end gap-1 text-xs font-medium"
          >
            {{ $t('projects.detail.next') }}
            <Icon
              name="mdi:arrow-right"
              size="0.875rem"
              class="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span class="text-foreground block truncate text-sm font-bold">
            {{ next.name }}
          </span>
        </NuxtLinkLocale>
      </nav>
    </aside>

    <div
      ref="gallery"
      class="space-y-4 px-4 py-6 md:px-5 lg:col-start-1 lg:row-start-1"
    >
      <ul
        v-if="project.mobileImages?.length"
        :aria-label="$t('projects.detail.mobileScreens')"
        class="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5"
      >
        <li v-for="image in project.mobileImages" :key="image.src">
          <a
            :href="fullSize(image.src)"
            :data-pswp-width="image.width"
            :data-pswp-height="image.height"
            target="_blank"
            class="block rounded-2xl"
          >
            <NuxtImg
              :src="image.src"
              :alt="image.alt"
              sizes="sm:50vw md:33vw xl:20vw"
              format="webp"
              class="w-full rounded-2xl border shadow-lg motion-safe:transition-transform motion-safe:hover:-translate-y-1"
            />
          </a>
        </li>
      </ul>

      <ul
        v-if="desktopImages.length"
        :aria-label="$t('projects.detail.screenshots')"
        class="space-y-4"
      >
        <li v-for="image in desktopImages" :key="image.src">
          <a
            :href="fullSize(image.src)"
            :data-pswp-width="image.width"
            :data-pswp-height="image.height"
            target="_blank"
            class="block rounded-lg"
          >
            <NuxtImg
              :src="image.src"
              :alt="image.alt"
              sizes="sm:100vw lg:70vw"
              format="webp"
              class="w-full rounded-lg border"
            />
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute('projects-slug');
const { projects } = useProjects();

const index = computed(() =>
  projects.value.findIndex(project => project.id === route.params.slug)
);

if (index.value === -1) {
  throw createError({ fatal: true, statusCode: 404 });
}

const project = computed(() => projects.value[index.value]);
const previous = computed(() => projects.value[index.value - 1]);
const next = computed(() => projects.value[index.value + 1]);
// Desktop screenshots first, then the cover as the last image.
const desktopImages = computed(() => {
  const [cover, ...screenshots] = project.value?.images ?? [];
  return cover ? [...screenshots, cover] : screenshots;
});

const img = useImage();
const fullSize = (src: string) => img(src, { format: 'webp' });

const gallery = useTemplateRef<HTMLElement>('gallery');
useLightbox(gallery);

useSeoMeta({
  description: () => project.value?.summary,
  ogDescription: () => project.value?.summary,
  ogTitle: () => project.value?.name,
  title: () => project.value?.name,
});
</script>
