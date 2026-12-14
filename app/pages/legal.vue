<template>
  <PageSection>
    <PageHeader :title="$t('legal.title')" :lead="$t('legal.lead')" />

    <div
      class="text-foreground/90 max-w-3xl space-y-12 text-base leading-relaxed"
    >
      <p class="text-muted-foreground -mt-4 text-sm">
        {{ $t('legal.updated') }}
      </p>

      <section class="space-y-3">
        <h2 :class="headingClass">{{ $t('legal.publisher.title') }}</h2>
        <p>{{ $t('legal.publisher.text') }}</p>
        <p>
          <i18n-t keypath="legal.publisher.contact" scope="global">
            <template #email>
              <a :href="email?.href" class="underline">{{ email?.text }}</a>
            </template>
            <template #contactPage>
              <NuxtLinkLocale :to="{ name: 'contact' }" class="underline">
                {{ $t('legal.publisher.contactPage') }}
              </NuxtLinkLocale>
            </template>
          </i18n-t>
        </p>
      </section>

      <section class="space-y-3">
        <h2 :class="headingClass">{{ $t('legal.data.title') }}</h2>
        <p>{{ $t('legal.data.collected') }}</p>
        <p>{{ $t('legal.data.sent') }}</p>
        <p>{{ $t('legal.data.kept') }}</p>
        <p>{{ $t('legal.data.rights') }}</p>
      </section>

      <section class="space-y-3">
        <h2 :class="headingClass">{{ $t('legal.services.title') }}</h2>
        <ul class="list-disc space-y-2 pl-5">
          <li v-for="service in services" :key="service">
            <strong class="text-foreground font-semibold"
              >{{ $t(`legal.services.${service}.name`) }}{{ separator }}</strong
            >
            {{ $t(`legal.services.${service}.text`) }}
          </li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 :class="headingClass">{{ $t('legal.cookies.title') }}</h2>
        <p>{{ $t('legal.cookies.intro') }}</p>
        <ul class="list-disc space-y-1 pl-5">
          <li>{{ $t('legal.cookies.security') }}</li>
          <li>{{ $t('legal.cookies.version') }}</li>
          <li>{{ $t('legal.cookies.theme') }}</li>
        </ul>
        <p>{{ $t('legal.cookies.consent') }}</p>
      </section>
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
const { locale, t } = useI18n({ useScope: 'global' });

const headingClass = 'text-foreground text-2xl font-bold tracking-tight';
const services = ['recaptcha', 'statistics', 'errors', 'flags'] as const;
const [email] = pickContacts(['email']);
// French puts a non-breaking space before the colon.
const separator = computed(() => (locale.value === 'fr' ? ' :' : ':'));

useSeoMeta({
  description: () => t('legal.seo.description'),
  ogDescription: () => t('legal.seo.description'),
  ogTitle: () => t('legal.title'),
  title: () => t('legal.title'),
});
</script>
