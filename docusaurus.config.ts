import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';
import { themes as prismThemes } from 'prism-react-renderer';
import { VERSION_LABEL } from './src/version';

/** Turn on together with the same setting of t3x.dev, when anyone can sign up. */
const signUpOpen = process.env.SIGN_UP_OPEN === 'true';

const config: Config = {
  title: 'T3X Docs',
  tagline: 'If it keeps changing, use T3X',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.t3x.dev',
  baseUrl: '/',

  organizationName: 't3x-dev',
  projectName: 't3x-docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Geist+Mono&family=Geist:wght@400..700&family=Mona+Sans:wdth,wght@75..125,200..900&display=swap',
  ],

  plugins: [
    () => ({
      name: 't3x-engine-in-the-browser',
      // Its YAML parser asks for two Node.js modules. It uses buffer for binary values only.
      configureWebpack: () => ({
        resolve: {
          fallback: { buffer: false, process: require.resolve('./plugins/browser-process.cjs') },
        },
      }),
    }),
    './plugins/llms-txt.ts',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/t3x-dev/t3x-docs/tree/main/',
          breadcrumbs: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      { docsRouteBasePath: '/', indexBlog: false, hashed: true, highlightSearchTermsOnTargetPage: true },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      logo: {
        alt: 'T3X docs',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 72,
        height: 27,
      },
      items: [
        { to: '/', label: 'Docs', position: 'left', activeBaseRegex: '.*' },
        { type: 'search', position: 'left' },
        { to: '/release', label: VERSION_LABEL, position: 'right', activeBaseRegex: '^$' },
        { href: 'https://github.com/t3x-dev/t3x-core', label: 'GitHub', position: 'right' },
        ...(signUpOpen
          ? [
              {
                href: 'https://beta.t3x.dev',
                label: 'Open T3X',
                position: 'right' as const,
                className: 'navbar-button',
              },
            ]
          : []),
      ],
    },
    footer: {
      style: 'dark',
      logo: { alt: 'T3X', src: 'img/logo-dark.svg', href: 'https://www.t3x.dev', width: 72, height: 27 },
      copyright: 'Say it “tex”. Open source, in public alpha.',
      links: [
        { label: 'Website', href: 'https://www.t3x.dev' },
        { label: 'Limits today', to: '/limits' },
        { label: 'Security', to: '/release/security' },
        { label: 'GitHub', href: 'https://github.com/t3x-dev/t3x-core' },
        { label: 'hi@t3x.dev', href: 'mailto:hi@t3x.dev' },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'typescript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
