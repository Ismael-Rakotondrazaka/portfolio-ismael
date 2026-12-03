<template>
  <PageSection>
    <PageHeader :title="$t('about.title')" />

    <div class="max-w-3xl space-y-4">
      <p
        v-for="paragraphKey in ['about.p1', 'about.p2', 'about.p3']"
        :key="paragraphKey"
        class="text-foreground/90 text-lg leading-relaxed"
      >
        {{ $t(paragraphKey) }}
      </p>
    </div>

    <CvDownloadButton v-if="cvUrl" class="mt-8" :url="cvUrl" />

    <section class="mt-16 md:mt-20">
      <SectionHeading>{{ $t('skills.title') }}</SectionHeading>

      <div class="grid gap-x-10 gap-y-8 md:grid-cols-2">
        <div v-for="group in skillGroups" :key="group.title">
          <h3 class="text-foreground mb-3 text-base font-bold">
            {{ group.title }}
          </h3>
          <TechnoList :technos="group.skills" />
        </div>
      </div>
    </section>

    <section class="mt-16 md:mt-20">
      <SectionHeading>{{ $t('skills.languages.title') }}</SectionHeading>

      <ul class="grid gap-4 sm:grid-cols-3">
        <li
          v-for="language in languages"
          :key="language.name"
          class="bg-card flex items-center gap-3 rounded-lg border p-4"
        >
          <FlagComponent :country="language.country" />
          <span>
            <span class="text-foreground block font-semibold">
              {{ language.name }}
            </span>
            <span class="text-muted-foreground block text-sm">
              {{ language.level }}
            </span>
          </span>
        </li>
      </ul>
    </section>
  </PageSection>
</template>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'global' });
const cvUrl = useCvUrl();
const { languages, skillGroups } = useSkills();

useSeoMeta({
  description: () => t('about.seo.description'),
  ogDescription: () => t('about.seo.description'),
  ogTitle: () => t('about.title'),
  title: () => t('about.title'),
});
</script>
