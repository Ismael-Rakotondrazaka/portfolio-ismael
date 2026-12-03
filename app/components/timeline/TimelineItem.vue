<template>
  <li class="relative grid gap-3 md:grid-cols-[9rem_1fr] md:gap-8">
    <div class="relative md:pt-6 md:text-right">
      <p class="text-muted-foreground text-sm font-medium">
        {{ entry.period }}
      </p>
      <span
        aria-hidden="true"
        class="absolute top-7 -right-[calc(1rem+5px)] hidden size-2.5 rounded-full md:block"
        :class="
          entry.current
            ? 'bg-green-600 ring-4 ring-green-600/20'
            : entry.kind === 'work'
              ? 'bg-primary'
              : 'bg-background border-border border-2'
        "
      />
    </div>

    <Card
      class="gap-4"
      :class="{
        'border-primary/40 from-primary/10 via-card to-card bg-linear-to-br':
          entry.kind === 'work',
      }"
    >
      <CardHeader class="gap-1.5">
        <h2 class="text-foreground text-xl font-bold tracking-tight">
          {{ entry.title }}
        </h2>
        <p class="text-base">
          <LinkedNameText v-bind="entry.organisation" />
          <span v-if="entry.location" class="text-muted-foreground">
            · {{ entry.location }}
          </span>
        </p>
        <CardAction
          class="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm font-medium"
        >
          <span
            class="inline-flex items-center gap-1.5"
            :class="
              entry.kind === 'work' ? 'text-primary' : 'text-muted-foreground'
            "
          >
            <Icon
              :name="
                entry.kind === 'work'
                  ? 'mdi:briefcase-outline'
                  : 'mdi:school-outline'
              "
              size="1rem"
              aria-hidden="true"
            />
            {{ $t(`experiences.page.kinds.${entry.kind}`) }}
          </span>
          <span
            v-if="entry.current"
            class="inline-flex items-center gap-1.5 text-green-700"
          >
            <span
              class="size-1.5 rounded-full bg-green-600"
              aria-hidden="true"
            />
            {{ $t('experiences.page.current') }}
          </span>
        </CardAction>
      </CardHeader>

      <CardContent
        v-if="entry.description || entry.bullets.length || entry.highlights"
      >
        <p v-if="entry.description" class="text-foreground/90 text-base">
          {{ entry.description }}
        </p>

        <ul
          v-if="entry.bullets.length"
          class="text-foreground/90 list-disc space-y-2 pl-5 text-base"
        >
          <li v-for="(bullet, i) in entry.bullets" :key="i">
            <template v-if="bullet.project">
              <LinkedNameText v-bind="bullet.project" />
              –
            </template>
            {{ bullet.text }}
          </li>
        </ul>

        <ul v-if="entry.highlights" class="mt-6 space-y-4">
          <ExperienceHighlightItem
            v-for="highlight in entry.highlights"
            :key="highlight.name"
            v-bind="highlight"
            heading-tag="h3"
          />
        </ul>
      </CardContent>

      <CardFooter v-if="entry.technos.length">
        <TechnoList :technos="entry.technos" />
      </CardFooter>
    </Card>
  </li>
</template>

<script lang="ts" setup>
import type { TimelineEntry } from '~/utils';

defineProps<{ entry: TimelineEntry }>();
</script>
