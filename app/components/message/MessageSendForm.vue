<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod';
import { useForm } from 'vee-validate';
import { toast } from 'vue-sonner';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/components/ui/input-group';
import {
  MESSAGE_CONTENT_MAX_LENGTH,
  MESSAGE_NAME_MAX_LENGTH,
} from '#shared/utils/schemas/messages/storeMessage';
import contacts from '~/assets/data/contacts.json';

const RECAPTCHA_TIMEOUT_MS = 10_000;
const COUNTER_VISIBLE_FROM_LENGTH = MESSAGE_CONTENT_MAX_LENGTH * 0.9;
const contactEmail =
  contacts.find(contact => contact.id === 'email')?.text ?? '';

const { n, t, te } = useI18n({
  useScope: 'global',
});

// The schema's messages are i18n keys (see storeMessage.ts); other messages pass through.
const translateErrors = (errors: string[]) =>
  errors.map(error =>
    te(error)
      ? t(error, {
          contentMax: n(MESSAGE_CONTENT_MAX_LENGTH),
          nameMax: n(MESSAGE_NAME_MAX_LENGTH),
        })
      : error
  );

const sentToEmail = ref<null | string>(null);

const { handleSubmit, isSubmitting, resetForm, setErrors } = useForm({
  initialValues: {
    content: '',
    email: '',
    name: '',
  },
  validationSchema: toTypedSchema(
    StoreMessageBodySchema.omit({ recaptchaToken: true })
  ),
});

const buttonText = computed(() =>
  isSubmitting.value
    ? t('messages.store.form.cta.loadingText')
    : t('messages.store.form.cta.text')
);

const { error, execute } = await useStoreMessage();

const op = useOpenPanel();

const { public: publicConfig } = useRuntimeConfig();
const { onLoaded } = useScriptGoogleRecaptcha();

// Without a timeout, a blocked reCAPTCHA script would leave the form waiting forever.
const getRecaptchaToken = () =>
  new Promise<string>((resolve, reject) => {
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      reject(new Error('reCAPTCHA timeout'));
    }, RECAPTCHA_TIMEOUT_MS);
    onLoaded(({ grecaptcha }) => {
      // api.js loads the real client asynchronously: execute only exists once ready.
      grecaptcha.ready(() => {
        if (timedOut) return;
        // grecaptcha returns a thenable without finally, hence Promise.resolve.
        Promise.resolve(
          grecaptcha.execute(publicConfig.scripts.googleRecaptcha.siteKey, {
            action: 'contact',
          })
        )
          .then(resolve, reject)
          .finally(() => clearTimeout(timer));
      });
    });
  });

const confirmationRef = ref<HTMLElement | null>(null);

// The submit button disappears with the form, so move focus to what replaced it.
const sendAnotherHandler = async () => {
  sentToEmail.value = null;
  await nextTick();
  document.getElementById('name')?.focus();
};

const createMessageHandler = handleSubmit(async values => {
  const recaptchaToken = await getRecaptchaToken().catch(() => undefined);

  if (!recaptchaToken) {
    toast.error(
      t('messages.store.recaptchaUnavailable', { email: contactEmail })
    );
    return;
  }

  await execute({ ...values, recaptchaToken });

  if (error.value !== undefined) {
    op.track('contact_form_submitted', { status: 'error' });
    if (error.value.data) {
      setErrors(error.value.data);
    }
    toast.error(error.value.message ?? t('messages.store.error'));
  } else {
    op.track('contact_form_submitted', { status: 'success' });
    sentToEmail.value = values.email;
    resetForm();
    await nextTick();
    confirmationRef.value?.focus();
  }
});
</script>

<template>
  <Card class="w-full sm:max-w-md">
    <CardHeader>
      <CardTitle class="text-foreground text-lg font-bold">
        {{ $t('messages.store.form.title') }}
      </CardTitle>
    </CardHeader>

    <CardContent v-if="sentToEmail" class="space-y-4">
      <p
        ref="confirmationRef"
        tabindex="-1"
        class="text-foreground flex items-start gap-2 text-base outline-none"
      >
        <Icon
          name="mdi:check-circle"
          class="mt-1 shrink-0 text-green-700 dark:text-green-400"
        />
        {{ $t('messages.store.sent', { email: sentToEmail }) }}
      </p>
      <Button variant="outline" @click="sendAnotherHandler">
        {{ $t('messages.store.sendAnother') }}
      </Button>
    </CardContent>

    <template v-else>
      <CardContent>
        <form
          id="message-store"
          action="/api/messages"
          method="POST"
          novalidate
          @submit="createMessageHandler"
        >
          <FieldGroup>
            <VeeField v-slot="{ field, errors }" name="name">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="name">
                  {{ $t('messages.store.form.name.label') }}
                  <RequiredMark />
                </FieldLabel>
                <Input
                  id="name"
                  v-bind="field"
                  autocomplete="name"
                  required
                  :placeholder="$t('messages.store.form.name.placeholder')"
                  :aria-invalid="!!errors.length"
                />
                <FieldError
                  v-if="errors.length"
                  :errors="translateErrors(errors)"
                />
              </Field>
            </VeeField>

            <VeeField v-slot="{ field, errors }" name="email">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="email">
                  {{ $t('messages.store.form.email.label') }}
                  <RequiredMark />
                </FieldLabel>
                <Input
                  id="email"
                  v-bind="field"
                  type="email"
                  autocomplete="email"
                  required
                  :placeholder="$t('messages.store.form.email.placeholder')"
                  :aria-invalid="!!errors.length"
                />
                <FieldError
                  v-if="errors.length"
                  :errors="translateErrors(errors)"
                />
              </Field>
            </VeeField>

            <VeeField v-slot="{ field, errors }" name="phoneNumber">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="phoneNumber">
                  {{ $t('messages.store.form.phoneNumber.label') }}
                  <span class="text-muted-foreground font-normal">
                    {{ $t('messages.store.form.optional') }}
                  </span>
                </FieldLabel>
                <PhoneInput
                  id="phoneNumber"
                  :aria-invalid="!!errors.length"
                  @on-update:model-value="field['onUpdate:modelValue']"
                />
                <FieldError
                  v-if="errors.length"
                  :errors="translateErrors(errors)"
                />
              </Field>
            </VeeField>

            <VeeField v-slot="{ field, errors }" name="content">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="content">
                  {{ $t('messages.store.form.content.label') }}
                  <RequiredMark />
                </FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    id="content"
                    v-bind="field"
                    required
                    :placeholder="t('messages.store.form.content.placeholder')"
                    :rows="6"
                    class="min-h-24 resize-none"
                    :aria-invalid="!!errors.length"
                  />
                  <InputGroupAddon
                    v-if="
                      (field.value?.length || 0) >= COUNTER_VISIBLE_FROM_LENGTH
                    "
                    align="block-end"
                  >
                    <InputGroupText class="tabular-nums">
                      {{
                        $t('messages.store.form.content.counter', {
                          count: field.value?.length || 0,
                          max: MESSAGE_CONTENT_MAX_LENGTH,
                        })
                      }}
                    </InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError
                  v-if="errors.length"
                  :errors="translateErrors(errors)"
                />
              </Field>
            </VeeField>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter class="flex-col items-start gap-3">
        <Button
          type="submit"
          form="message-store"
          :disabled="isSubmitting"
          data-track="contact_form_submit_clicked"
        >
          <Icon name="mdi:send" size="1rem" />
          {{ buttonText }}
        </Button>
        <p class="text-muted-foreground text-xs">
          <i18n-t keypath="messages.store.form.privacy" scope="global">
            <template #legal>
              <NuxtLinkLocale :to="{ name: 'legal' }" class="underline">
                {{ $t('messages.store.form.legalLink') }}
              </NuxtLinkLocale>
            </template>
          </i18n-t>
        </p>
      </CardFooter>
    </template>
  </Card>
</template>
