import type { Publication } from '@/types/publication';

/** Use the same bibliographic line on the homepage and the Publications page. */
export function formatPublicationVenue(
  publication: Pick<Publication, 'type' | 'journal' | 'conference' | 'volume' | 'issue' | 'pages' | 'year'>
): string {
  const journal = publication.journal || publication.conference || '';
  if (publication.type === 'preprint') {
    return journal || 'Work in Progress';
  }

  const volume = publication.volume
    ? `${publication.volume}${publication.issue ? `(${publication.issue})` : ''}`
    : '';
  const pages = publication.pages?.replace(/--/g, '–') || '';
  return [volume, journal, pages, `(${publication.year})`].filter(Boolean).join(' ');
}

/** Prefer the publisher/article URL; resolve DOI only when no URL is supplied. */
export function getPublicationLink(
  publication: Pick<Publication, 'url' | 'doi'>
): string | undefined {
  return publication.url || (publication.doi ? `https://doi.org/${publication.doi}` : undefined);
}
