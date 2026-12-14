<template>
  <PageSection class="bg-navy text-navy-foreground">
    <h2 class="text-3xl font-extrabold tracking-tight md:text-4xl">
      {{ $t('home.process.title') }}
    </h2>

    <ol class="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <li
        v-for="step in steps"
        :key="step.id"
        class="border-navy-foreground/20 border-t pt-5"
      >
        <span
          class="bg-navy-foreground/10 flex size-11 items-center justify-center rounded-lg"
        >
          <Icon :name="step.icon" size="1.5rem" aria-hidden="true" />
        </span>
        <h3 class="mt-4 text-lg font-bold">
          {{ $t(`home.process.steps.${step.id}.title`) }}
        </h3>
        <p class="text-navy-foreground/80 mt-2">
          {{ $t(`home.process.steps.${step.id}.text`) }}
        </p>
      </li>
    </ol>
  </PageSection>
</template>

<script lang="ts" setup>
const steps = [
  { icon: 'mdi:lightbulb-on-outline', id: 'understand' },
  { icon: 'mdi:pencil-ruler', id: 'design' },
  { icon: 'mdi:rocket-launch-outline', id: 'build' },
  { icon: 'mdi:shield-check-outline', id: 'follow' },
] as const;
</script>
