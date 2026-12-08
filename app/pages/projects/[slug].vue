<template>
  <PageSection v-if="project">
    <ArrowLink :to="{ name: 'projects' }" back class="mb-8">
      {{ $t('projects.detail.back') }}
    </ArrowLink>

    <PageHeader
      :label="
        [project.caseStudy.role, project.context, project.years]
          .filter(Boolean)
          .join(' · ')
      "
      :title="project.name"
      :lead="project.summary"
    />

    <div class="-mt-4 mb-10 flex flex-col gap-4 md:mb-14">
      <TechnoList :technos="project.technos" />
      <div class="flex flex-wrap gap-3">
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
            <Icon name="mdi:arrow-top-right" size="1rem" aria-hidden="true" />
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

    <div class="bg-muted mb-12 overflow-hidden rounded-lg border md:mb-16">
      <NuxtImg
        v-if="cover"
        :src="cover.src"
        :alt="cover.alt"
        sizes="sm:100vw lg:1100px"
        class="w-full object-cover"
      />
      <ImagePlaceholder v-else />
    </div>

    <div class="max-w-3xl space-y-12">
      <section
        v-if="project.caseStudy.overview || project.caseStudy.features?.length"
      >
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.overview') }}
        </h2>
        <p
          v-if="project.caseStudy.overview"
          class="text-foreground/90 text-lg leading-relaxed"
        >
          {{ project.caseStudy.overview }}
        </p>
        <ul
          v-if="project.caseStudy.features?.length"
          class="text-foreground/90 mt-5 list-disc space-y-2 pl-5 text-lg leading-relaxed"
        >
          <li v-for="feature in project.caseStudy.features" :key="feature">
            {{ feature }}
          </li>
        </ul>
      </section>

      <section v-if="project.caseStudy.responsibilities?.length">
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.responsibilities') }}
        </h2>
        <ol class="space-y-3">
          <li
            v-for="(item, i) in project.caseStudy.responsibilities"
            :key="item"
            class="bg-card flex gap-4 rounded-lg border p-4 text-lg"
          >
            <span class="text-primary font-bold tabular-nums">{{ i + 1 }}</span>
            <span class="text-foreground/90">{{ item }}</span>
          </li>
        </ol>
      </section>
    </div>

    <section v-if="screenshots.length" class="mt-12">
      <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
        {{ $t('projects.detail.screenshots') }}
      </h2>
      <ul class="grid gap-6 md:grid-cols-2">
        <li
          v-for="image in screenshots"
          :key="image.src"
          class="bg-muted overflow-hidden rounded-lg border"
        >
          <NuxtImg
            :src="image.src"
            :alt="image.alt"
            sizes="sm:100vw md:50vw lg:540px"
            class="w-full"
          />
        </li>
      </ul>
    </section>

    <section v-if="project.caseStudy.technical.length" class="mt-12 max-w-3xl">
      <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
        {{ $t('projects.detail.technical') }}
      </h2>
      <ul
        class="text-muted-foreground list-disc space-y-2 pl-5 leading-relaxed"
      >
        <li v-for="item in project.caseStudy.technical" :key="item">
          {{ item }}
        </li>
      </ul>
    </section>

    <nav
      :aria-label="$t('projects.detail.otherProjects')"
      class="mt-16 grid gap-4 md:grid-cols-2"
    >
      <NuxtLinkLocale
        v-if="previous"
        :to="projectRoute(previous.id)"
        class="group bg-card hover:border-primary/40 rounded-lg border p-5"
      >
        <span
          class="text-muted-foreground flex items-center gap-1 text-sm font-medium"
        >
          <Icon
            name="mdi:arrow-left"
            size="1rem"
            class="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          {{ $t('projects.detail.previous') }}
        </span>
        <span class="text-foreground mt-1 block font-bold">
          {{ previous.name }}
        </span>
      </NuxtLinkLocale>
      <NuxtLinkLocale
        v-if="next"
        :to="projectRoute(next.id)"
        class="group bg-card hover:border-primary/40 rounded-lg border p-5 text-right md:col-start-2"
      >
        <span
          class="text-muted-foreground flex items-center justify-end gap-1 text-sm font-medium"
        >
          {{ $t('projects.detail.next') }}
          <Icon
            name="mdi:arrow-right"
            size="1rem"
            class="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span class="text-foreground mt-1 block font-bold">
          {{ next.name }}
        </span>
      </NuxtLinkLocale>
    </nav>
  </PageSection>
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
const cover = computed(() => project.value?.images[0]);
const screenshots = computed(() => project.value?.images.slice(1) ?? []);

useSeoMeta({
  description: () => project.value?.summary,
  ogDescription: () => project.value?.summary,
  ogTitle: () => project.value?.name,
  title: () => project.value?.name,
});
</script>
