<template>
  <PageSection id="home">
    <div
      class="grid grid-cols-1 items-center gap-10 md:py-6 lg:grid-cols-[3fr_2fr] lg:gap-16"
    >
      <div>
        <p class="text-muted-foreground mb-3 text-base font-medium md:text-lg">
          {{ $t('welcome.greeting') }}
        </p>

        <h1
          class="text-foreground text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl lg:text-7xl"
        >
          {{ $t('author.fullName') }}
        </h1>

        <p
          class="text-foreground mt-6 text-xl font-bold tracking-tight md:text-3xl"
        >
          {{ $t('author.status') }}
        </p>

        <p
          class="text-foreground/90 mt-3 max-w-2xl text-lg leading-relaxed md:text-xl"
        >
          {{ $t('author.pitch') }}
        </p>

        <p class="text-muted-foreground mt-4 max-w-2xl text-sm md:text-base">
          {{ $t('author.availability') }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <Button as-child size="lg">
            <NuxtLinkLocale
              :to="{ name: 'projects' }"
              data-track="projects_cta_clicked"
              data-track-location="hero"
            >
              {{ $t('welcome.projectsCta.text') }}
            </NuxtLinkLocale>
          </Button>

          <Button as-child size="lg" variant="outline">
            <NuxtLinkLocale
              :to="{ name: 'contact' }"
              data-track="contact_cta_clicked"
              data-track-location="hero"
            >
              {{ $t('welcome.cta.text') }}
            </NuxtLinkLocale>
          </Button>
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

<style scoped></style>
