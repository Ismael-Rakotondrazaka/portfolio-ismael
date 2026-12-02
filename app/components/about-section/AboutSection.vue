<template>
  <div id="about" class="bg-primary px-3 py-20">
    <div class="mx-auto w-full max-w-5xl">
      <SectionTitle>
        {{ $t('about.title') }}
      </SectionTitle>

      <div class="max-w-3xl space-y-3">
        <p
          v-for="paragraphKey in ['about.p1', 'about.p2', 'about.p3']"
          :key="paragraphKey"
          class="text-base tracking-wide text-white"
        >
          {{ $t(paragraphKey) }}
        </p>
      </div>

      <CvDownloadButton v-if="cvUrl" class="mt-8" :url="cvUrl" />
    </div>
  </div>
</template>

<script lang="ts" setup>
const cvUrl = useCvUrl();
</script>

<style scoped></style>
