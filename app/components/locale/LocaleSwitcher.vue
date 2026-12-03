<template>
  <Select :model-value="locale" @update:model-value="handleSelect">
    <SelectTrigger
      class="text-foreground hover:bg-muted w-fit border-0 bg-transparent shadow-none"
      size="sm"
      :aria-label="$t('common.language')"
    >
      <SelectValue>
        <FlagComponent :country="currentOption.country" />

        <span class="hidden lg:inline">{{ currentOption.label }}</span>
      </SelectValue>
    </SelectTrigger>
    <SelectContent>
      <SelectItem
        v-for="(option, code) in localeOptions"
        :key="code"
        :value="code"
      >
        <FlagComponent :country="option.country" />
        {{ option.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>

<script lang="ts" setup>
import type { AcceptableValue } from 'reka-ui';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const { locale } = useI18n({ useScope: 'global' });
const switchLocalePath = useSwitchLocalePath();

// Same countries as the phone input defaults.
const localeOptions = {
  en: { country: 'GB', label: 'English' },
  fr: { country: 'FR', label: 'Français' },
};

const currentOption = computed(() => localeOptions[locale.value]);

function handleSelect(value: AcceptableValue) {
  if (typeof value !== 'string') return;
  const newPath = switchLocalePath(value as 'en' | 'fr');
  navigateTo(newPath);
}
</script>
