<template>
  <PageSection id="education">
    <SectionHeading>{{ $t('educations.title') }}</SectionHeading>

    <EducationList :educations="educations" />
  </PageSection>
</template>

<script lang="ts" setup>
const { rt, tm } = useI18n({
  useScope: 'global',
});

const educations: ComputedRef<Education[]> = computed(() => {
  const educationList = tm('educations.list') as Education[];

  return educationList.map(education => ({
    description: rt(education.description!),
    location: rt(education.location!),
    period: rt(education.period!),
    title: rt(education.title),
  }));
});
</script>

<style scoped></style>
