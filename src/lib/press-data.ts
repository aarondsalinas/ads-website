/**
 * Loads public press records joined with their publication. The build fails
 * if a record names a publication that doesn't exist.
 */
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import type { Press } from '@/content/schemas';
import { byDateDesc, isPublic } from '@/lib/press';

export interface PressItem extends Press {
  publicationName: string;
  logo: ImageMetadata | undefined;
  /** Whether the publication may appear in the homepage carousel. */
  carousel: boolean;
}

export async function getPublicPress(): Promise<PressItem[]> {
  const publications = new Map(
    (await getCollection('publications')).map((entry) => [entry.data.id, entry.data]),
  );
  const items = (await getCollection('press')).map(({ data }) => {
    const publication = publications.get(data.publication);
    if (!publication) {
      throw new Error(`press "${data.id}" references unknown publication "${data.publication}"`);
    }
    return {
      ...data,
      publicationName: publication.name,
      carousel: publication.carousel,
      // image() is typed loosely in the shared schema; Astro resolves it to ImageMetadata.
      logo: publication.logo as ImageMetadata | undefined,
    };
  });
  return byDateDesc(items.filter(isPublic));
}

/** Whether the piece names Aaron (used for Person `subjectOf`). */
export function namesAaron(item: Pick<Press, 'association'>): boolean {
  return ['feature', 'quoted', 'named'].includes(item.association);
}
