<template>
  <ul v-if="technos.length > 0" class="flex flex-row flex-wrap gap-1.5">
    <TagChip v-for="techno in technos" :key="techno">{{ techno }}</TagChip>
  </ul>
</template>

<script lang="ts" setup>
interface Props {
  technos?: string[];
}

withDefaults(defineProps<Props>(), {
  technos: () => [],
});
</script>
