<template>
  <PageSection id="about">
    <SectionHeading>{{ $t('about.title') }}</SectionHeading>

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
  </PageSection>
</template>

<script lang="ts" setup>
const cvUrl = useCvUrl();
</script>

<style scoped></style>
