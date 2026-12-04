<template>
  <PageSection id="home">
    <div
      class="grid grid-cols-1 items-center gap-10 md:py-6 lg:grid-cols-[3fr_2fr] lg:gap-16"
    >
      <div>
        <p
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
        >
          <span class="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {{ $t('author.availability') }}
        </p>

        <i18n-t
          keypath="author.pitch"
          tag="h1"
          scope="global"
          class="text-foreground max-w-3xl text-4xl leading-[1.1] font-extrabold tracking-tight md:text-5xl lg:text-6xl"
        >
          <template #idea>
            <span class="relative inline-block">
              {{ $t('author.pitchIdea') }}
              <!-- Hand-drawn double stroke, drawn once on load. -->
              <svg
                class="text-emphasis pointer-events-none absolute -bottom-[0.28em] -left-[4%] h-[0.42em] w-[108%] overflow-visible"
                viewBox="0 0 200 24"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  class="swoosh"
                  d="M4 15 C 45 5, 120 2, 196 9"
                  pathLength="1"
                />
                <path
                  class="swoosh swoosh--second"
                  d="M28 21 C 75 13, 135 12, 182 16"
                  pathLength="1"
                />
              </svg>
            </span>
          </template>
          <template #highlight>
            <span class="text-emphasis">{{ $t('author.pitchHighlight') }}</span>
          </template>
        </i18n-t>

        <p class="mt-6 text-base md:text-lg">
          <span class="text-foreground font-semibold">
            {{ $t('author.fullName') }}
          </span>
          <span class="text-muted-foreground">
            · {{ $t('author.status') }}
          </span>
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <Button as-child size="lg">
            <NuxtLinkLocale
              :to="{ name: 'contact' }"
              data-track="contact_cta_clicked"
              data-track-location="hero"
            >
              {{ $t('welcome.cta.text') }}
            </NuxtLinkLocale>
          </Button>

          <CvDownloadButton v-if="cvUrl" size="lg" :url="cvUrl" />
        </div>
      </div>

      <NuxtImg
        class="w-56 justify-self-center md:w-72 lg:w-80 lg:justify-self-end"
        sizes="sm:70vw md:40vw lg:320px"
        src="/images/profiles/profile-320x365.png"
        format="webp"
        :alt="$t('welcome.imgAlt', { name: $t('author.fullName') })"
      />
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
const cvUrl = useCvUrl();
</script>

<style scoped>
.swoosh {
  stroke: currentColor;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: swoosh-draw 0.6s ease-out 0.3s forwards;
}

.swoosh--second {
  stroke-width: 3;
  animation-delay: 0.75s;
}

@keyframes swoosh-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .swoosh {
    animation: none;
    stroke-dashoffset: 0;
  }
}
</style>
