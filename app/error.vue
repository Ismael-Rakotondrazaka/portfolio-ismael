<template>
  <div class="w-full">
    <NuxtLayout>
      <PageSection>
        <PageHeader
          :label="String(error?.statusCode ?? '')"
          :title="$t(`errorPage.${kind}.title`)"
          :lead="$t(`errorPage.${kind}.text`)"
        />

        <div class="flex flex-wrap gap-3">
          <Button size="lg" @click="leave('index')">
            {{ $t('errorPage.home') }}
          </Button>
          <Button size="lg" variant="outline" @click="leave('projects')">
            {{ $t('errorPage.projects') }}
          </Button>
        </div>
      </PageSection>
    </NuxtLayout>
  </div>
</template>

<script lang="ts" setup>
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const { t } = useI18n({ useScope: 'global' });
const localePath = useLocalePath();

const kind = computed(() =>
  props.error?.statusCode === 404 ? 'notFound' : 'generic'
);

useHead({ title: () => t(`errorPage.${kind.value}.title`) });

const leave = (name: 'index' | 'projects') =>
  clearError({ redirect: localePath(name) });
</script>
