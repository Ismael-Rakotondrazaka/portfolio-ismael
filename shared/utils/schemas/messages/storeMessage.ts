import { z } from 'zod';

import type { Request, ResponseError } from '#shared/utils';

import { PhoneNumberSchema } from '../phoneNumber';

export const MESSAGE_CONTENT_MAX_LENGTH = 20_000;

export const StoreMessageBodySchema = z.object({
  content: z.string().min(1).max(MESSAGE_CONTENT_MAX_LENGTH),
  email: z.string().email(),
  name: z.string().min(1).max(200),
  // An empty phone field means no phone number.
  phoneNumber: z
    .union([z.literal('').transform(() => undefined), PhoneNumberSchema])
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
