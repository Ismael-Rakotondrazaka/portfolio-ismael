<template>
  <footer class="bg-navy text-navy-foreground">
    <div class="mx-auto w-full max-w-6xl px-4 pt-12 pb-6 md:px-6">
      <div
        class="grid gap-10 md:grid-cols-[1fr_auto_auto] md:items-start md:gap-16"
      >
        <div class="flex items-center gap-4">
          <NuxtImg
            class="ring-navy-foreground/30 size-16 shrink-0 rounded-full ring-2"
            src="/images/profiles/profile-circle-150x150.png"
            width="64"
            height="64"
            format="webp"
            alt=""
          />
          <div>
            <p class="text-lg font-bold tracking-tight">
              {{ $t('author.fullName') }}
            </p>
            <p class="text-navy-foreground/80">{{ $t('author.status') }}</p>
            <p class="text-navy-foreground/60 mt-1 text-sm">
              {{ $t('footer.location') }}
            </p>
          </div>
        </div>

        <nav :aria-label="$t('footer.pages')">
          <ul
            class="grid grid-cols-2 gap-x-8 gap-y-2 font-medium md:grid-cols-1"
          >
            <li v-for="menu in menus" :key="menu.id">
              <NuxtLinkLocale
                :to="menu.to"
                class="text-navy-foreground/80 hover:text-navy-foreground hover:underline"
              >
                {{ $t(menu.textKey) }}
              </NuxtLinkLocale>
            </li>
          </ul>
        </nav>

        <ul :aria-label="$t('footer.contacts')" class="flex gap-3">
          <li v-for="link in links" :key="link.id">
            <NuxtLink
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              class="border-navy-foreground/40 hover:bg-navy-foreground hover:text-navy focus-visible:ring-navy-foreground flex size-11 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
              data-track="social_link_clicked"
              :data-track-link_text="link.id"
              data-track-location="footer"
            >
              <Icon :name="link.icon" size="1.25rem" aria-hidden="true" />
              <span class="sr-only">
                {{ $t(`contact.channels.${link.id}`) }}
                <template v-if="link.external">
                  {{ $t('footer.newTab') }}
                </template>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div
        class="border-navy-foreground/15 text-navy-foreground/60 mt-10 flex flex-col gap-2 border-t pt-6 text-sm md:flex-row md:items-center md:justify-between"
      >
        <p>&copy; {{ year }} {{ $t('author.fullName') }}</p>
        <NuxtLinkLocale
          to="/legal"
          class="hover:text-navy-foreground hover:underline"
        >
          {{ $t('footer.legal') }}
        </NuxtLinkLocale>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import menusData from '~/assets/data/menus.json';
import type { Menu } from '~/utils';

const menus: Menu[] = menusData;

// Plain outline marks read better on navy than the boxed icons in contacts.json.
const icons = {
  email: 'mdi:email-outline',
  github: 'mdi:github',
  linkedin: 'mdi:linkedin',
} as const;

const links = pickContacts(['email', 'linkedin', 'github']).map(link => ({
  ...link,
  icon: icons[link.id as keyof typeof icons],
}));

const year = new Date().getFullYear();
</script>
