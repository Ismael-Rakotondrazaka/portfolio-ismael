<template>
  <li>
    <Card>
      <CardHeader>
        <p class="text-muted-foreground text-sm font-medium">
          {{ period }} · {{ location }}
        </p>
        <CardTitle>
          <h3 class="text-foreground text-xl font-bold tracking-tight">
            {{ post }}
          </h3>
        </CardTitle>
        <CardDescription class="text-base">
          <NuxtLink
            v-if="company.website"
            :to="company.website"
            target="_blank"
            :external="true"
            class="text-primary font-semibold underline-offset-4 hover:underline"
          >
            {{ company.name }}
          </NuxtLink>
          <span v-else class="text-foreground font-semibold">
            {{ company.name }}
          </span>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul class="text-foreground/90 list-disc space-y-2 pl-5 text-base">
          <li v-for="(bullet, i) in bullets" :key="i">
            <template v-if="bullet.project">
              <NuxtLink
                v-if="bullet.project.website"
                :to="bullet.project.website"
                target="_blank"
                :external="true"
                class="text-primary font-semibold underline underline-offset-4"
              >
                {{ bullet.project.name }}
              </NuxtLink>
              <strong v-else>{{ bullet.project.name }}</strong>
              –
            </template>
            {{ bullet.text }}
          </li>
        </ul>

        <ul v-if="highlights" class="mt-6 space-y-4">
          <ExperienceHighlightItem
            v-for="highlight in highlights"
            :key="highlight.name"
            v-bind="highlight"
          />
        </ul>
      </CardContent>

      <CardFooter>
        <TechnoList :technos="technos" />
      </CardFooter>
    </Card>
  </li>
</template>

<script lang="ts" setup>
import type { Experience } from '~/utils/types/experiences';

defineProps<Experience>();
</script>

<style scoped></style>
