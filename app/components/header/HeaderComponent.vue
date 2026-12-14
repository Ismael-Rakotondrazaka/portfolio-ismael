<template>
  <header class="bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
    <div
      class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6"
    >
      <NuxtLinkLocale
        :to="{ name: 'index' }"
        class="text-navy dark:text-foreground flex items-center gap-2 font-bold tracking-tight"
      >
        <Icon name="internal:logo-ismael" size="1.75rem" aria-hidden="true" />
        <span>{{ $t('author.fullName') }}</span>
      </NuxtLinkLocale>

      <nav :aria-label="$t('header.mainNav')" class="hidden md:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in navItems" :key="item.id">
            <NuxtLinkLocale
              :to="item.to"
              :aria-current="item.active ? 'page' : undefined"
              class="hover:text-primary relative inline-flex h-16 items-center px-3 text-sm font-medium transition-colors"
              :class="
                item.active
                  ? 'text-primary after:bg-primary after:absolute after:inset-x-3 after:bottom-0 after:h-0.5'
                  : 'text-muted-foreground'
              "
              data-track="nav_link_clicked"
              :data-track-link="item.id"
            >
              {{ item.label }}
            </NuxtLinkLocale>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-1">
        <LocaleSwitcher />
        <ColorModeToggle />

        <Sheet v-model:open="menuOpen">
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="md:hidden"
              :aria-label="$t('header.openMenu')"
            >
              <Icon name="mdi:menu" size="1.5rem" aria-hidden="true" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" class="px-6 py-6">
            <SheetTitle class="text-muted-foreground text-sm font-medium">
              {{ $t('header.menu') }}
            </SheetTitle>
            <SheetDescription class="sr-only">
              {{ $t('header.mainNav') }}
            </SheetDescription>

            <nav :aria-label="$t('header.mainNav')">
              <ul class="flex flex-col gap-1">
                <li v-for="item in navItems" :key="item.id">
                  <NuxtLinkLocale
                    :to="item.to"
                    :aria-current="item.active ? 'page' : undefined"
                    class="hover:text-primary block rounded-md py-2 text-lg font-semibold"
                    :class="item.active ? 'text-primary' : 'text-foreground'"
                    data-track="nav_link_clicked"
                    :data-track-link="item.id"
                    @click="menuOpen = false"
                  >
                    {{ item.label }}
                  </NuxtLinkLocale>
                </li>
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import menusData from '~/assets/data/menus.json';
import type { Menu } from '~/utils';

const { t } = useI18n({ useScope: 'global' });
const route = useRoute();
const getRouteBaseName = useRouteBaseName();

const menus: Menu[] = menusData;

const menuOpen = ref(false);

// Home-section links are never marked active: only real page routes are.
const navItems = computed(() => {
  const current = String(getRouteBaseName(route) ?? '');
  return menus.map(menu => ({
    active:
      menu.to.name !== 'index' &&
      (current === menu.to.name || current.startsWith(`${menu.to.name}-`)),
    id: menu.id,
    label: t(menu.textKey),
    to: menu.to,
  }));
});
</script>
