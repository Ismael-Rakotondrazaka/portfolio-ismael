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
            <li v-for="language in languages" :key="language.name">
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
import rawSkillGroups from '~/assets/data/skills.json';
import type { SkillGroup, SpokenLanguage } from '~/utils/types/skills';

const { rt, t, tm } = useI18n({
  useScope: 'global',
});

const skillGroupsData: SkillGroup[] = rawSkillGroups;

const skillGroups = computed<SkillGroup[]>(() =>
  skillGroupsData.map(group => ({
    skills: group.skills,
    title: t(group.title),
  }))
);

const languages = computed<SpokenLanguage[]>(() =>
  (tm('skills.languages.list') as SpokenLanguage[]).map(language => ({
    level: rt(language.level),
    name: rt(language.name),
  }))
);
</script>
