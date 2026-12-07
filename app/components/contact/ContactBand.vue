<template>
  <PageSection id="contact">
    <Card class="gap-0 p-6 md:p-10">
      <div class="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div>
          <h2
            class="text-foreground text-2xl font-bold tracking-tight md:text-3xl"
          >
            {{ $t('contact.band.title') }}
          </h2>
          <p class="text-muted-foreground mt-3 text-lg">
            {{ $t('contact.band.text') }}
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <Button as-child size="lg">
              <NuxtLinkLocale
                :to="{ name: 'contact' }"
                data-track="contact_cta_clicked"
                data-track-location="home_contact"
              >
                {{ $t('welcome.cta.text') }}
              </NuxtLinkLocale>
            </Button>

            <CvDownloadButton v-if="cvUrl" size="lg" :url="cvUrl" />
          </div>
        </div>

        <ContactChannels
          :ids="['email', 'phone', 'linkedin', 'github']"
          location="home_contact"
        />
      </div>
    </Card>
  </PageSection>
</template>

<script lang="ts" setup>
const cvUrl = useCvUrl();
</script>
