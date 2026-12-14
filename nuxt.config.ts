// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';
import type { NuxtConfig } from 'nuxt/schema';

import projects from './app/assets/data/projects.json';

const isDev = process.env.NODE_ENV === 'development';

// Each path is prerendered in both locales; the default locale (en) is also served unprefixed.
// Not /contact: its form needs a CSRF token that matches the visitor's own cookie,
// and a prerendered page would serve the same build-time token to everyone.
const prerenderedPages = [
  '/career',
  '/legal',
  '/projects',
  '/skills',
  ...projects.map(project => `/projects/${project.id}`),
];

export default defineNuxtConfig({
  $development: {
    runtimeConfig: {
      // https://developers.google.com/recaptcha/docs/faq#id-like-to-run-automated-tests-with-recaptcha.-what-should-i-do
      recaptchaSecretKey: '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe',
    },
    scripts: {
      registry: {
        googleRecaptcha: {
          siteKey: '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
        },
      },
    },
    security: {
      rateLimiter: false,
    },
  },

  aiReady: {
    // also serve Markdown to AI bots whose Accept header prefers HTML
    botNegotiation: true,
    contentSignal: {
      aiInput: true,
      aiTrain: true,
      search: true,
    },
  },

  colorMode: {
    classSuffix: '',
    fallback: 'light',
    preference: 'light',
  },

  compatibilityDate: '2025-07-15',

  components: {
    dirs: [
      {
        global: true,
        path: '~/components/global',
      },
      {
        path: '~/components/common',
        pathPrefix: false,
      },
      '~/components',
    ],
  },
  css: ['~/assets/css/tailwind.css'],

  devtools: { enabled: true },

  fonts: {
    families: [
      {
        global: true,
        name: 'Manrope',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
      },
    ],
  },

  i18n: {
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    experimental: {
      localeDetector: './localeDetector.ts',
    },
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        file: 'en.json',
        language: 'en-US',
        name: 'English',
      },
      {
        code: 'fr',
        file: 'fr.json',
        language: 'fr-FR',
        name: 'Français',
      },
    ],
    strategy: 'prefix_and_default',
  },

  icon: {
    customCollections: [
      {
        dir: './app/assets/icons',
        prefix: 'internal',
      },
    ],
  },

  modules: [
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    'nuxt-zod-i18n',
    '@nuxtjs/i18n',
    '@vee-validate/nuxt',
    'shadcn-nuxt',
    '@nuxtjs/seo',
    'nuxt-security',
    '@nuxt/scripts',
    '@openpanel/nuxt',
    '@sentry/nuxt/module',
  ],

  ogImage: {
    enabled: false,
  },

  openpanel: {
    apiUrl: process.env.NUXT_PUBLIC_OPENPANEL_API_URL,
    clientId: process.env.NUXT_PUBLIC_OPENPANEL_CLIENT_ID,
    trackAttributes: true,
  },

  routeRules: {
    // csurf off: a prerendered page would hand every visitor the same build-time CSRF cookie.
    // The contact form asks /api/csrf for a token when it sends instead.
    ...Object.fromEntries(
      [
        '/',
        '/en',
        '/fr',
        ...prerenderedPages.flatMap(path => [path, `/en${path}`, `/fr${path}`]),
      ].map(path => [path, { csurf: false, prerender: true }])
    ),
  },

  runtimeConfig: {
    brevoSmtpKey: '',
    public: {
      contactEmail: '',
      contactFullName: '',
      sentryDsn: '',
    },
    recaptchaSecretKey: '',
  },

  schemaOrg: {
    identity: {
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'MG',
        addressLocality: 'Antananarivo',
      },
      email: 'ismaelrakotondrazaka@gmail.com',
      image: '/images/profiles/profile-circle-150x150.png',
      jobTitle: 'Full-Stack Developer',
      knowsLanguage: ['mg', 'fr', 'en'],
      name: 'Ismael RAKOTONDRAZAKA',
      sameAs: [
        'https://www.linkedin.com/in/ismael-rakotondrazaka',
        'https://github.com/Ismael-Rakotondrazaka',
      ],
      telephone: '+261349298978',
      type: 'Person',
    },
  },

  scripts: {
    registry: {
      googleRecaptcha: {},
    },
  },

  security: {
    csrf: {
      addCsrfTokenToEventCtx: true,
      // A fixed key keeps open pages' tokens valid across restarts and redeploys;
      // without it, nuxt-csurf picks a random one each time the server starts.
      encryptSecret: process.env.NUXT_CSURF_ENCRYPT_SECRET,
    },
    headers: {
      contentSecurityPolicy: {
        'connect-src': [
          "'self'",
          'wss:',
          'https://www.google.com',
          'https://www.recaptcha.net',
          'https://ite.ismaelrakoto.com',
          // trailing slash makes this a path-prefix match, covering /api/track etc.
          process.env.NUXT_PUBLIC_OPENPANEL_API_URL
            ? `${process.env.NUXT_PUBLIC_OPENPANEL_API_URL}/`
            : undefined,
        ].filter((value): value is string => !!value),
        'frame-src': [
          "'self'",
          'https://www.google.com',
          'https://www.recaptcha.net',
        ],
        'img-src': ["'self'", 'data:', 'https://flagcdn.com'],
        // no 'strict-dynamic': it doesn't propagate trust to the
        // dynamically-injected reCAPTCHA script, so allowlist it directly.
        'script-src': [
          "'self'",
          'https:',
          "'unsafe-inline'",
          'https://www.google.com',
          'https://www.gstatic.com',
          'https://www.recaptcha.net',
        ],
        // allows only reCAPTCHA's one known inline event handler
        'script-src-attr': [
          "'unsafe-hashes'",
          "'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='",
        ],
        'upgrade-insecure-requests': !isDev,
      },
      crossOriginEmbedderPolicy: isDev ? 'unsafe-none' : 'credentialless',
    },
    requestSizeLimiter: {
      maxRequestSizeInBytes: 500_000,
      maxUploadFileRequestInBytes: 500_000,
    },
  },

  sentry: {
    org: 'ismael-rakoto',
    project: 'portfolio',
    sentryUrl: 'https://ite.ismaelrakoto.com/',
  },

  shadcn: {
    /**
     * Directory that the component lives in.
     * Will respect the Nuxt aliases.
     * @link https://nuxt.com/docs/api/nuxt-config#alias
     * @default "@/components/ui"
     */
    componentDir: '@/components/ui',
    /**
     * Prefix for all the imported component.
     * @default "Ui"
     */
    prefix: '',
  },

  site: {
    defaultLocale: 'en',
    indexable: true,
    name: 'Ismael RAKOTONDRAZAKA',
  },

  sitemap: {
    sitemaps: {
      index: [
        {
          sitemap: 'https://hello.ismaelrakoto.com/sitemap.xml',
        },
        {
          sitemap: 'https://openmind.ismaelrakoto.com/sitemap_index.xml',
        },
        {
          sitemap: 'https://campus-flow.ismaelrakoto.com/sitemap_index.xml',
        },
        {
          sitemap: 'https://minili.ismaelrakoto.com/sitemap.xml',
        },
      ],
    },
    zeroRuntime: true,
  },

  skewProtection: {
    enabled: true,
  },

  sourcemap: {
    client: 'hidden',
  },

  veeValidate: {
    // disable or enable auto imports
    autoImports: true,
    // Use different names for components
    componentNames: {
      ErrorMessage: 'VeeErrorMessage',
      Field: 'VeeField',
      FieldArray: 'VeeFieldArray',
      Form: 'VeeForm',
    },
  },

  vite: {
    optimizeDeps: {
      include: [
        '@vee-validate/zod',
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@vueuse/core',
        'class-variance-authority',
        'clsx',
        '@lucide/vue',
        'reka-ui',
        'tailwind-merge',
        'vee-validate',
        'vue-sonner',
        'zod',
        '@unhead/schema-org/vue',
        'base-vue-phone-input',
        'libphonenumber-js',
      ],
    },
    plugins: [
      tailwindcss() as Exclude<NuxtConfig['vite'], undefined>['plugins'],
    ],
  },

  zodI18n: {
    /**
     * Since we choose to use "en" and "fr" as locales' code,
     * we have to tell zod errors to use those codes.
     */
    localeCodesMapping: {
      'en-GB': 'en',
      'fr-FR': 'fr',
    },
    useModuleLocale: true,
  },
});
