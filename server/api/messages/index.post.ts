import { StoreMessageBodySchema } from '#shared/utils';

const __handler__: ToEventHandler<StoreMessageRequest> = async event => {
  const translator = await Translator.new(event);

  try {
    const validator = new Validator(translator);
    const requestInputGetter = new RequestInputGetter(event, validator);

    const body = await requestInputGetter.getValidatedBody(
      StoreMessageBodySchema
    );

    const recaptchaVerification = await verifyRecaptchaToken(
      body.recaptchaToken
    );

    if (!recaptchaVerification.success) {
      throw Exception.badRequest({
        data: {},
        message: translator.t('messages.store.recaptchaFailed'),
        translator,
      });
    }

    const contactEmailResult = await sendContactEmail({
      content: body.content,
      email: body.email,
      name: body.name,
      phoneNumber: body.phoneNumber,
    });

    if (contactEmailResult.success) {
      return {
        message: translator.t('messages.store.success'),
      };
    } else {
      throw Exception.internalServer({
        cause: new Error(contactEmailResult.error),
        data: {},
        event,
        message: translator.t('messages.store.error'),
        translator,
      });
    }
  } catch (error) {
    throw Exception.fromUnknown({
      error,
      event,
      translator,
    }).getNuxtError();
  }
};

export default defineEventHandler(__handler__);
