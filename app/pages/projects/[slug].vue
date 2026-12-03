<template>
  <PageSection v-if="project">
    <ArrowLink :to="{ name: 'projects' }" back class="mb-8">
      {{ $t('projects.detail.back') }}
    </ArrowLink>

    <PageHeader
      :label="`${project.context} · ${project.years}`"
      :title="project.name"
      :lead="project.summary"
    />

    <div class="-mt-4 mb-10 flex flex-col gap-4 md:mb-14">
      <TechnoList :technos="project.technos" />
      <div class="flex flex-wrap gap-x-6 gap-y-2">
        <ArrowLink
          :to="project.source"
          external
          data-track="project_link_clicked"
          :data-track-project_name="project.id"
          data-track-link_type="source"
        >
          {{ $t('projects.source') }}
        </ArrowLink>
        <ArrowLink
          v-if="project.demo"
          :to="project.demo"
          external
          data-track="project_link_clicked"
          :data-track-project_name="project.id"
          data-track-link_type="demo"
        >
          {{ $t('projects.demo') }}
        </ArrowLink>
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
      <section v-if="project.caseStudy.context">
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.context') }}
        </h2>
        <p class="text-foreground/90 text-lg leading-relaxed">
          {{ project.caseStudy.context }}
        </p>
      </section>

      <section v-if="project.caseStudy.whatIDid.length">
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.whatIDid') }}
        </h2>
        <ul
          class="text-foreground/90 list-disc space-y-3 pl-5 text-lg leading-relaxed"
        >
          <li v-for="item in project.caseStudy.whatIDid" :key="item">
            {{ item }}
          </li>
        </ul>
      </section>

      <section v-if="project.caseStudy.howItWorks?.length">
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.howItWorks') }}
        </h2>
        <ol class="space-y-3">
          <li
            v-for="(step, i) in project.caseStudy.howItWorks"
            :key="step.title"
            class="bg-card flex gap-4 rounded-lg border p-4"
          >
            <span class="text-primary font-bold tabular-nums">{{ i + 1 }}</span>
            <span>
              <span class="text-foreground block font-semibold">
                {{ step.title }}
              </span>
              <span class="text-muted-foreground block">{{ step.note }}</span>
            </span>
          </li>
        </ol>
      </section>

      <section v-if="project.caseStudy.result">
        <h2 class="text-foreground mb-4 text-2xl font-bold tracking-tight">
          {{ $t('projects.detail.result') }}
        </h2>
        <p class="text-foreground/90 text-lg leading-relaxed">
          {{ project.caseStudy.result }}
        </p>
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

    <nav
      :aria-label="$t('projects.detail.otherProjects')"
      class="mt-16 grid gap-4 md:grid-cols-2"
    >
      <NuxtLinkLocale
        v-if="previous"
        :to="projectRoute(previous.id)"
        class="bg-card hover:border-primary/40 rounded-lg border p-5"
      >
        <span class="text-muted-foreground block text-sm font-medium">
          ← {{ $t('projects.detail.previous') }}
        </span>
        <span class="text-foreground mt-1 block font-bold">
          {{ previous.name }}
        </span>
      </NuxtLinkLocale>
      <NuxtLinkLocale
        v-if="next"
        :to="projectRoute(next.id)"
        class="bg-card hover:border-primary/40 rounded-lg border p-5 text-right md:col-start-2"
      >
        <span class="text-muted-foreground block text-sm font-medium">
          {{ $t('projects.detail.next') }} →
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
