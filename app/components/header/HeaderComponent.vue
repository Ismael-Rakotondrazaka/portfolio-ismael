<template>
  <header
    class="bg-background/90 text-foreground sticky top-0 right-0 left-0 z-2 flex h-16 shrink-0 items-center gap-2 border-b backdrop-blur"
  >
    <div class="flex w-full items-center justify-between gap-2 px-4">
      <div class="flex items-center gap-2">
        <SidebarTrigger class-name="-ml-1" />
        <span class="block font-bold text-ellipsis">{{
          $t('author.fullName')
        }}</span>
        <span class="text-muted-foreground hidden text-ellipsis xl:block">
          {{ $t('author.status') }}
        </span>
      </div>

      <LocaleSwitcher />
    </div>
  </header>
</template>

<script lang="ts" setup>
import { SidebarTrigger } from '@/components/ui/sidebar';
</script>

<style scoped></style>
