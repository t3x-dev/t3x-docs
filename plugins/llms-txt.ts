import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** Writes llms.txt, the list of pages that AI tools look for. Only pages with a slug are listed. */
export default function llmsTxt({ siteDir, siteConfig }: LoadContext): Plugin {
  return {
    name: 'llms-txt',
    async postBuild({ outDir }) {
      const docs = path.join(siteDir, 'docs');
      const files = (await readdir(docs, { recursive: true })).filter((file) => file.endsWith('.mdx'));
      const lines = await Promise.all(
        files.sort().map(async (file) => {
          const page = await readFile(path.join(docs, file), 'utf8');
          const field = (name: string) => page.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1];
          const slug = field('slug');
          if (!slug) return [];
          const description = field('description');
          return `- [${field('title')}](${siteConfig.url}${slug})${description ? `: ${description}` : ''}`;
        }),
      );
      const text = [
        '# T3X',
        '',
        '> Version control for structured state. People and AI propose exact changes, and a person approves them.',
        '',
        ...lines.flat(),
        '',
      ].join('\n');
      await writeFile(path.join(outDir, 'llms.txt'), text);
    },
  };
}
