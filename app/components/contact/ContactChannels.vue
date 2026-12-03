<template>
  <ul class="divide-y">
    <li v-for="channel in channels" :key="channel.id">
      <NuxtLink
        :href="channel.href"
        :target="channel.external ? '_blank' : undefined"
        class="group flex items-center gap-3 py-3"
        data-track="social_link_clicked"
        :data-track-link_text="channel.id"
        :data-track-location="location"
      >
        <Icon
          :name="channel.icon"
          size="1.25rem"
          class="text-primary shrink-0"
          aria-hidden="true"
        />
        <span class="min-w-0 flex-1">
          <span class="text-foreground block text-sm font-semibold">
            {{ $t(`contact.channels.${channel.id}`) }}
          </span>
          <span
            class="text-muted-foreground group-hover:text-primary block truncate text-sm"
          >
            {{ channel.text }}
          </span>
        </span>
        <span
          v-if="channel.external"
          class="text-primary text-sm"
          aria-hidden="true"
          >↗</span
        >
      </NuxtLink>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { ContactId } from '~/utils';

const props = defineProps<{ ids: ContactId[]; location: string }>();

const channels = computed(() => pickContacts(props.ids));
</script>
