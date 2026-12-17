import { siteOrigin } from '@/lib/cms/site-origin';
import { getSitemapEntries } from '@/lib/cms/sitemap-entries';

const headers = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-store',
};

const groups: Record<string, string> = {
  expeditions: 'Mountaineering Expeditions',
  trekking: 'Trekking Adventures',
  climbing: 'Rock Climbing',
  journeys: 'Tours and Cultural Journeys',
  tours: 'Tours and Cultural Journeys',
  destinations: 'Destinations',
  'travel-essentials': 'Travel Guides',
  blogs: 'Travel Articles',
};

function clean(value: string) {
  return value.replace(/[\r\n\t]+/g, ' ')
    .replace(/[\\[\]<>]/g, '')
    .trim();
}

export async function GET() {
  try {
    const origin = siteOrigin();

    if (!origin) {
      return new Response('Site configuration unavailable.', {
        status: 503, headers,
      });
    }

    const entries = await getSitemapEntries(origin);
    const sections = new Map<string, string[]>();

    for (const entry of entries) {
      const url = new URL(entry.loc);

      if (url.origin !== origin.origin) continue;

      const parts = entry.path.split('/').filter(Boolean);
      const category = parts[0] === 'destinations' && parts.length > 1
        ? parts[1]
        : parts[0];

      const group = groups[category] || 'Company and Information';
      const title = clean(entry.title) || clean(entry.path);

      const links = sections.get(group) || [];
      links.push(`- [${title}](${url.href})`);
      sections.set(group, links);
    }

    const lines = [
      '# Indus Trekking & Tour',
      '',
      '> Pakistan-based adventure travel company offering trekking, mountaineering expeditions, rock climbing and cultural journeys.',
      '',
      'This document lists public, indexable website resources.',
      'Refer to the linked official pages for current itineraries, availability and travel requirements.',
      '',
    ];

    const order = [
      'Company and Information',
      'Mountaineering Expeditions',
      'Trekking Adventures',
      'Rock Climbing',
      'Tours and Cultural Journeys',
      'Destinations',
      'Travel Guides',
      'Travel Articles',
    ];

    for (const group of order) {
      const links = sections.get(group);
      if (!links?.length) continue;
      lines.push(`## ${group}`, '', ...links, '');
    }

    return new Response(lines.join('\n'), { headers });

  } catch {
    console.warn('[INDUS llms.txt] Published content unavailable');

    return new Response('AI discovery document temporarily unavailable.', {
      status: 503, headers,
    });
  }
}