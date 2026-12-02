<template>
  <footer
    id="contact"
    class="border-highlight bg-primary mt-32 w-full border-t-4 p-3"
  >
    <div
      class="flex w-full flex-row-reverse flex-wrap items-center justify-evenly"
    >
      <div class="w-full max-w-md -translate-y-16 lg:-translate-y-32">
        <MessageSendForm class="w-full" />
      </div>

      <div class="flex w-full max-w-md flex-col items-start gap-3">
        <Button
          v-for="link in contacts"
          :key="link.id"
          as-child
          variant="link"
          class="text-white"
        >
          <NuxtLink
            :href="link.href"
            :target="
              link.id === 'github' || link.id === 'linkedin'
                ? '_blank'
                : undefined
            "
            class=""
            data-track="social_link_clicked"
            :data-track-link_text="link.id"
            data-track-location="footer"
          >
            <Icon :name="link.icon" size="2rem" />
            <p class="">
              {{ link.text }}
            </p>
          </NuxtLink>
        </Button>
      </div>
    </div>

    <hr class="mx-auto my-7 block h-[0.15rem] w-2/3 bg-white md:w-1/2" />

    <p class="my-5 text-center text-white">
      &copy; {{ year }} {{ $t('author.fullName') }}
    </p>
  </footer>
</template>

<script lang="ts" setup>
import contacts from '~/assets/data/contacts.json';

const year = new Date().getFullYear();
</script>

<style scoped></style>
