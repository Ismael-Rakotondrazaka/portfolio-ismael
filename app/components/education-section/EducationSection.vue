<template>
  <PageSection id="education">
    <SectionHeading>{{ $t('educations.title') }}</SectionHeading>

    <EducationList :educations="educations" />
  </PageSection>
</template>

<script lang="ts" setup>
const { educations } = useEducations();
</script>
