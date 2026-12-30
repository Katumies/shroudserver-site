import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ShroudServer',
  tagline: 'A fan project and its worklog',
  favicon: 'img/logo.svg',
  future: {v4: true, faster: true},
  url: 'https://katumies.github.io',
  baseUrl: '/shroudserver-site/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    // The tags of a worklog entry are the parts of the game it changed.
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      const changes = result.frontMatter.changes as {area: string}[] | undefined;
      if (changes) result.frontMatter.tags = [...new Set(changes.map((c) => c.area))];
      return result;
    },
  },
  i18n: {defaultLocale: 'en', locales: ['en']},
  plugins: ['./plugins/latest-posts.js'],
  presets: [
    [
      'classic',
      {
        docs: {path: 'docs', routeBasePath: '/', sidebarPath: './sidebars.ts', breadcrumbs: false},
        blog: {
          path: 'worklog',
          routeBasePath: 'worklog',
          blogTitle: 'Worklog',
          blogDescription: 'What changed on ShroudServer, month by month.',
          blogSidebarCount: 0,
          postsPerPage: 'ALL',
          showReadingTime: true,
          // Only the English half counts, since nobody reads both tabs.
          readingTime: ({content, locale, defaultReadingTime}) =>
            defaultReadingTime({locale, content: content.split('<TabItem value="jargon"')[0]}),
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'throw',
        },
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    metadata: [{name: 'robots', content: 'noindex'}],
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: false},
    navbar: {
      title: 'ShroudServer',
      items: [
        {to: '/worklog', label: 'Worklog', position: 'left'},
        {to: '/status', label: 'Status', position: 'left'},
        {to: '/ideas', label: 'How it is built', position: 'left', activeBasePath: '/ideas'},
        {to: '/history', label: 'History', position: 'left', activeBasePath: '/history'},
        {to: '/about', label: 'About', position: 'left'},
        {to: '/glossary', label: 'Glossary', position: 'left'},
      ],
    },
    footer: {
      copyright:
        'A fan project by Katu. Not affiliated with Catnip Games. Shroud of the Avatar belongs to its owners.',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark},
  } satisfies Preset.ThemeConfig,
};
export default config;
