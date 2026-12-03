<template>
  <PageSection>
    <PageHeader :title="$t('contact.title')" :lead="$t('contact.lead')" />

    <div class="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-start">
      <MessageSendForm class="sm:max-w-none" />

      <Card class="gap-2">
        <CardHeader>
          <h2 class="text-foreground text-lg font-bold">
            {{ $t('contact.channels.title') }}
          </h2>
        </CardHeader>
        <CardContent>
          <ContactChannels
            :ids="['email', 'phone', 'linkedin', 'github', 'website']"
            location="contact_page"
          />
        </CardContent>
      </Card>
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
const { t } = useI18n({ useScope: 'global' });

useSeoMeta({
  description: () => t('contact.seo.description'),
  ogDescription: () => t('contact.seo.description'),
  ogTitle: () => t('contact.seo.title'),
  title: () => t('contact.seo.title'),
});
</script>
