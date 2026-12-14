import { parsePhoneNumberWithError } from 'libphonenumber-js';
import { z } from 'zod';

/** `invalidMessage` replaces zod's default text, e.g. with an i18n key. */
export const createPhoneNumberSchema = (invalidMessage?: string) =>
  z.string().transform((value, ctx) => {
    const invalidIssueData: z.IssueData = {
      code: z.ZodIssueCode.custom,
      message: invalidMessage,
    };

    try {
      const result = parsePhoneNumberWithError(value, {
        defaultCountry: 'FR',
      });

      if (result.isValid() === false) {
        ctx.addIssue(invalidIssueData);

        return z.NEVER;
      }

      return result.formatInternational();
    } catch {
      ctx.addIssue(invalidIssueData);

      return z.NEVER;
    }
  });

export const PhoneNumberSchema = createPhoneNumberSchema();
