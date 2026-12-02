<template>
  <footer id="contact" class="bg-card scroll-mt-20 border-t">
    <div class="mx-auto w-full max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <div
        class="flex flex-col-reverse gap-10 lg:flex-row lg:items-start lg:justify-between"
      >
        <ul class="flex flex-col gap-4">
          <li v-for="link in contacts" :key="link.id">
            <NuxtLink
              :href="link.href"
              :target="
                link.id === 'github' || link.id === 'linkedin'
                  ? '_blank'
                  : undefined
              "
              class="text-foreground hover:text-primary inline-flex items-center gap-3 text-base font-medium"
              data-track="social_link_clicked"
              :data-track-link_text="link.id"
              data-track-location="footer"
            >
              <Icon :name="link.icon" size="1.25rem" class="text-primary" />
              {{ link.text }}
            </NuxtLink>
          </li>
        </ul>

        <MessageSendForm class="w-full" />
      </div>

      <p class="text-muted-foreground mt-14 border-t pt-6 text-sm">
        &copy; {{ year }} {{ $t('author.fullName') }}
      </p>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import contacts from '~/assets/data/contacts.json';

const year = new Date().getFullYear();
</script>

<style scoped></style>
