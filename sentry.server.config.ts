import * as Sentry from '@sentry/nuxt';

Sentry.init({
  // No personal data in error reports (the legal page says so): no IP or user,
  // no cookies, no headers and no request bodies such as the contact form.
  dataCollection: {
    cookies: false,
    httpBodies: [],
    httpHeaders: false,
    userInfo: false,
  },

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  dsn: useRuntimeConfig().public.sentryDsn,
});
