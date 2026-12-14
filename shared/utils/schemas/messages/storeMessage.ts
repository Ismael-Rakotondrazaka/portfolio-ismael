import { z } from 'zod';

import type { Request, ResponseError } from '#shared/utils';

import { createPhoneNumberSchema } from '../phoneNumber';

export const MESSAGE_CONTENT_MAX_LENGTH = 20_000;
export const MESSAGE_NAME_MAX_LENGTH = 200;

// Messages are i18n keys: the form translates them, for its own checks and the server's.
const errorKey = (field: string, error: string) =>
  `messages.store.form.${field}.errors.${error}`;

export const StoreMessageBodySchema = z.object({
  content: z
    .string()
    .min(1, errorKey('content', 'required'))
    .max(MESSAGE_CONTENT_MAX_LENGTH, errorKey('content', 'tooLong')),
  email: z.string().email(errorKey('email', 'invalid')),
  name: z
    .string()
    .min(1, errorKey('name', 'required'))
    .max(MESSAGE_NAME_MAX_LENGTH, errorKey('name', 'tooLong')),
  // An empty phone field means no phone number.
  phoneNumber: z
    .union([
      z.literal('').transform(() => undefined),
      createPhoneNumberSchema(errorKey('phoneNumber', 'invalid')),
    ])
    .optional(),
  recaptchaToken: z.string().min(1),
});

export type StoreMessageBody = z.infer<typeof StoreMessageBodySchema>;

export type StoreMessageData = {
  message: string;
};

export type StoreMessageError = ResponseError<StoreMessageRequest>;

export type StoreMessageErrorData = StoreMessageError['data'];

export type StoreMessageRequest = Request<StoreMessageData, StoreMessageBody>;
