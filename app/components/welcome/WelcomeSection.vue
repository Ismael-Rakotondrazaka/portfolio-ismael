<template>
  <div class="relative">
    <div class="absolute top-10 left-[2%] w-7 md:w-12 lg:top-1/5 lg:w-20">
      <Icon
        name="mdi:code-tags"
        class="text-highlight text-3xl hover:animate-spin md:text-5xl"
      />
    </div>

    <div class="absolute top-[40%] right-[5%] w-7 rotate-12 md:w-12 lg:w-20">
      <Icon
        name="mdi:earth"
        class="text-highlight text-3xl hover:animate-bounce md:text-5xl"
      />
    </div>

    <div
      class="absolute right-[60%] bottom-[10%] w-7 -rotate-12 md:w-12 lg:w-20"
    >
      <Icon
        name="mdi:code-block-tags"
        class="text-highlight text-3xl hover:animate-ping md:text-5xl"
      />
    </div>

    <div
      id="home"
      class="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center justify-items-center xl:grid-cols-2 xl:justify-items-stretch"
    >
      <div class="relative mb-10 w-full p-3 md:mb-0 lg:w-auto">
        <div class="mb-5">
          <p
            id="welcome.greeting"
            v-motion="{
              initial: {
                x: -20,
                opacity: 0,
              },
              visibleOnce: {
                x: 0,
                opacity: 1,
                transition: {
                  duration: 500,
                },
              },
            }"
            class="text-muted-foreground text-base tracking-wide uppercase md:text-lg"
          >
            {{ $t('welcome.greeting') }}
          </p>

          <br />

          <h1
            v-motion="{
              initial: {
                x: -100,
                opacity: 0,
              },
              visibleOnce: {
                x: 0,
                opacity: 1,
                transition: {
                  delay: 400,
                  duration: 500,
                },
              },
            }"
            class="text-highlight mt-2 text-3xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl"
          >
            {{ $t('author.fullName') }}
          </h1>
        </div>

        <div class="mb-8 max-w-2xl space-y-3">
          <p class="text-primary text-xl font-bold md:text-3xl">
            {{ $t('author.status') }}
          </p>

          <p class="text-primary text-base md:text-xl">
            {{ $t('author.pitch') }}
          </p>

          <p class="text-muted-foreground text-sm md:text-base">
            {{ $t('author.availability') }}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-start gap-5">
          <Button
            v-motion="{
              initial: {
                scale: 0,
                opacity: 0,
              },
              visibleOnce: {
                scale: 1,
                opacity: 1,
                transition: {
                  delay: 700 + 500,
                },
              },
            }"
            @click="onContactClickHandler"
          >
            <Icon name="mdi:phone" />

            {{ $t('welcome.cta.text') }}
          </Button>

          <Button variant="outline" as-child>
            <NuxtLink
              v-motion="{
                initial: {
                  scale: 0,
                  opacity: 0,
                },
                visibleOnce: {
                  scale: 1,
                  opacity: 1,
                  transition: {
                    delay: 700 + 500,
                  },
                },
              }"
              target="_blank"
              to="/documents/cv-rakotondrazaka-fitia-ismael.pdf"
              :external="true"
              class="text-nowrap"
            >
              <Icon name="mdi:file-pdf" />
              {{ $t('welcome.cv.text') }}
            </NuxtLink>
          </Button>
        </div>
      </div>

      <NuxtImg
        v-motion="{
          initial: {
            scale: 0,
          },
          visibleOnce: {
            scale: 1,
            transition: {
              type: 'spring',
              stiffness: 300,
              damping: 20,
              mass: 1,
              delay: 500,
            },
          },
        }"
        class="w-56 justify-self-center md:w-72 lg:w-80"
        sizes="sm:70vw md:40vw lg:320px"
        src="/images/profiles/profile-320x365.png"
        format="webp"
        alt="Ismael profile image"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
const onContactClickHandler = () => {
  const element = document?.getElementById('contact');
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
    });
  }
};
</script>

<style scoped></style>
