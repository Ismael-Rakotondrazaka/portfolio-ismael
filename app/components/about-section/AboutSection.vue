<template>
  <div id="about" class="bg-primary px-3 py-20">
    <div class="mx-auto w-full max-w-5xl">
      <SectionTitle>
        {{ $t('about.title') }}
      </SectionTitle>

      <div class="mb-8 max-w-3xl space-y-3">
        <p
          v-for="paragraphKey in ['about.p1', 'about.p2', 'about.p3']"
          :key="paragraphKey"
          class="text-base tracking-wide text-white"
        >
          {{ $t(paragraphKey) }}
        </p>
      </div>

      <Button as-child variant="outline">
        <NuxtLink
          target="_blank"
          to="/documents/cv-rakotondrazaka-fitia-ismael.pdf"
          :external="true"
        >
          <Icon name="mdi:file-pdf" />

          {{ $t('welcome.cv.text') }}
        </NuxtLink>
      </Button>
    </div>
  </div>
</template>

<script lang="ts" setup></script>

<style scoped></style>
