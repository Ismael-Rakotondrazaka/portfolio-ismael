<template>
  <li class="">
    <Card>
      <CardHeader>
        <CardTitle>
          <span class="text-primary inline-block text-xl font-bold">
            {{ company.name }}
          </span>
          <template v-if="company.website">
            &nbsp;
            <NuxtLink
              :to="company.website"
              target="_blank"
              :external="true"
              class="text-primary font-light hover:underline"
            >
              {{ company.website }}
            </NuxtLink>
          </template>
        </CardTitle>

        <CardDescription>
          <span class="text-highlight block text-base font-bold">
            {{ post }}
          </span>
          <span class="mt-2 block text-base">
            <Icon name="mdi:map-marker" size="1rem" />
            {{ location }}
          </span>
        </CardDescription>

        <CardAction>
          <p
            class="inline-block rounded-full border border-slate-300 bg-slate-200 p-1 px-3 text-sm whitespace-nowrap text-black"
          >
            {{ period }}
          </p>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ul class="text-primary list-disc space-y-2 pl-5 text-base">
          <li v-for="(bullet, i) in bullets" :key="i">
            <template v-if="bullet.project">
              <NuxtLink
                v-if="bullet.project.website"
                :to="bullet.project.website"
                target="_blank"
                :external="true"
                class="font-bold underline"
              >
                {{ bullet.project.name }}
              </NuxtLink>
              <strong v-else>{{ bullet.project.name }}</strong>
              –
            </template>
            {{ bullet.text }}
          </li>
        </ul>

        <ul v-if="highlights" class="mt-6 space-y-6">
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
