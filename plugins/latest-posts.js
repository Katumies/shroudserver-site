// Gives the worklog list, the home page and Status the worklog entries, read from their front matter.
const fs = require('fs');
const path = require('path');
const {parseMarkdownFile, DEFAULT_PARSE_FRONT_MATTER} = require('@docusaurus/utils');

module.exports = function latestPosts(context) {
  const dir = path.join(context.siteDir, 'worklog');
  return {
    name: 'latest-posts',
    getPathsToWatch: () => [`${dir}/**/*.{md,mdx}`],
    async loadContent() {
      const files = fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f));
      const posts = await Promise.all(
        files.map(async (f) => {
          const filePath = path.join(dir, f);
          const {frontMatter: m} = await parseMarkdownFile({
            filePath,
            fileContent: fs.readFileSync(filePath, 'utf8'),
            parseFrontMatter: DEFAULT_PARSE_FRONT_MATTER,
          });
          if (!m.slug || !m.date || !m.title) throw new Error(`${f}: title, date and slug are required`);
          if (!m.changes?.length) throw new Error(`${f}: "changes" is required, see src/data/entries.ts`);
          return {
            changes: m.changes,
            title: m.title,
            description: m.description ?? '',
            slug: m.slug,
            date: new Date(m.date).toISOString(),
          };
        }),
      );
      return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({posts: content});
    },
  };
};
