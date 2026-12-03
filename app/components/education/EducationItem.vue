<template>
  <li>
    <Card>
      <CardHeader>
        <p
          v-if="period || location"
          class="text-muted-foreground text-sm font-medium"
        >
          {{ [period, location].filter(Boolean).join(' · ') }}
        </p>
        <CardTitle>
          <h3 class="text-foreground text-xl font-bold tracking-tight">
            {{ title }}
          </h3>
        </CardTitle>
      </CardHeader>

      <CardContent v-if="description">
        <p class="text-foreground/90 text-base">
          {{ description }}
        </p>
      </CardContent>
    </Card>
  </li>
</template>

<script lang="ts" setup>
import type { Education } from '~/utils/types/educations';

withDefaults(
  defineProps<
    Pick<Education, 'description' | 'location' | 'period' | 'title'>
  >(),
  {
    description: null,
    location: null,
    period: null,
  }
);
</script>

<style scoped></style>
