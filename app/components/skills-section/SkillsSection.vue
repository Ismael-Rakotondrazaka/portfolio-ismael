<template>
  <PageSection id="skills">
    <SectionHeading
      :link-to="{ name: 'skills' }"
      :link-text="$t('home.skills.link')"
    >
      {{ $t('home.skills.title') }}
    </SectionHeading>

    <div class="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
      <SkillGroupItem
        v-for="group in skillGroups"
        :key="group.title"
        :group="group"
        heading-tag="h3"
      />
    </div>
  </PageSection>
</template>

<script lang="ts" setup>
const { skillGroups } = useSkills();
</script>
