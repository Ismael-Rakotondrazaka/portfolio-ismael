<template>
  <footer class="bg-card border-t">
    <div
      class="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm md:flex-row md:items-center md:justify-between md:px-6"
    >
      <p class="text-muted-foreground">
        &copy; {{ year }} {{ $t('author.fullName') }}
      </p>

      <ul class="flex flex-wrap gap-x-5 gap-y-2 font-medium">
        <li>
          <NuxtLinkLocale
            to="/legal"
            class="text-foreground hover:text-primary"
          >
            {{ $t('footer.legal') }}
          </NuxtLinkLocale>
        </li>
        <li v-for="link in links" :key="link.id">
          <NuxtLink
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            class="text-foreground hover:text-primary"
            data-track="social_link_clicked"
            :data-track-link_text="link.id"
            data-track-location="footer"
          >
            {{ $t(`contact.channels.${link.id}`) }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script lang="ts" setup>
const links = pickContacts(['email', 'linkedin', 'github']);

const year = new Date().getFullYear();
</script>
