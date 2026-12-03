/**
 * Loads a page's copy from the `pages` collection. Fails the build when the
 * file is missing so a route can never render without its content.
 */
import { getEntry, render } from 'astro:content';

export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing page content: src/content/pages/${id}.md`);
  const { Content } = await render(entry);
  return {
    data: entry.data,
    Content,
    hasBody: Boolean(entry.body?.replace(/<!--[\s\S]*?-->/g, '').trim()),
  };
}
