<template>
  <PageSection id="skills">
    <SectionHeading>{{ $t('skills.title') }}</SectionHeading>

    <div class="grid gap-4 md:grid-cols-2">
      <Card v-for="group in skillGroups" :key="group.title" class="gap-4">
        <CardHeader>
          <h3 class="text-foreground text-lg font-bold">
            {{ group.title }}
          </h3>
        </CardHeader>

        <CardContent>
          <TechnoList :technos="group.skills" />
        </CardContent>
      </Card>

      <Card class="gap-4">
        <CardHeader>
          <h3 class="text-foreground text-lg font-bold">
            {{ $t('skills.languages.title') }}
          </h3>
        </CardHeader>

        <CardContent>
          <ul class="space-y-1.5 text-base">
            <li
              v-for="language in languages"
              :key="language.name"
              class="flex items-center gap-2"
            >
              <FlagComponent :country="language.country" />
              <span class="font-semibold">{{ language.name }}</span>
              <span class="text-muted-foreground"> – {{ language.level }}</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
const { languages, skillGroups } = useSkills();
</script>
