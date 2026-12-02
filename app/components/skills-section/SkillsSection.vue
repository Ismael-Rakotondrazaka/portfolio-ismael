<template>
  <div id="skills" class="relative min-h-screen py-20">
    <div class="absolute top-[1%] left-[10%] w-7 md:w-12 lg:w-20">
      <Icon
        name="mdi:star"
        class="text-highlight text-3xl hover:animate-spin md:text-5xl"
      />
    </div>

    <div class="absolute top-[40%] right-[10%] w-7 md:w-12 lg:w-20">
      <Icon
        name="mdi:code-tags"
        class="text-highlight text-3xl hover:animate-spin md:text-5xl"
      />
    </div>

    <div class="absolute bottom-0 left-[3%] w-7 md:w-12 lg:w-20">
      <Icon
        name="mdi:card-account-details"
        class="text-highlight text-3xl hover:animate-ping md:text-5xl"
      />
    </div>

    <div class="mx-auto w-full max-w-5xl">
      <SectionTitle>
        {{ $t('skills.title') }}
      </SectionTitle>
    </div>

    <div class="mx-auto w-full max-w-5xl space-y-5">
      <Card v-for="group in skillGroups" :key="group.title">
        <CardHeader>
          <h2 class="text-primary text-xl font-bold">
            {{ group.title }}
          </h2>
        </CardHeader>

        <CardContent>
          <TechSkillList :skills="group.skills" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 class="text-primary text-xl font-bold">
            {{ $t('skills.languages.title') }}
          </h2>
        </CardHeader>

        <CardContent>
          <ul class="text-primary space-y-2 text-base">
            <li v-for="language in languages" :key="language.name">
              <strong>{{ language.name }}</strong> – {{ language.level }}
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  </div>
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
