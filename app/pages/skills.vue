<template>
  <PageSection>
    <PageHeader :title="$t('skills.title')" :lead="$t('skills.page.lead')" />

    <CvDownloadButton v-if="cvUrl" class="-mt-4 mb-10" :url="cvUrl" />

    <div class="grid gap-x-10 gap-y-8 md:grid-cols-2">
      <div v-for="group in skillGroups" :key="group.title">
        <h2 class="text-foreground mb-3 text-base font-bold">
          {{ group.title }}
        </h2>
        <TechnoList :technos="group.skills" />
      </div>
    </div>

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
  description: () => t('skills.page.seo.description'),
  ogDescription: () => t('skills.page.seo.description'),
  ogTitle: () => t('skills.title'),
  title: () => t('skills.title'),
});
</script>
