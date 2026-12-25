import { connection as requireRuntime } from 'next/server';
import { siteOrigin } from '@/lib/cms/site-origin';
import { getSitemapEntries } from '@/lib/cms/sitemap-entries';

const headers = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-store',
};

const groups: Record<string, string> = {
  expeditions: 'Mountaineering and High-Altitude Expeditions in Pakistan',
  trekking: 'Guided Trekking Tours in Pakistan',
  climbing: 'Rock Climbing and Alpine Climbing in Pakistan',
  journeys: 'Pakistan Adventure Tours and Cultural Journeys',
  tours: 'Pakistan Adventure Tours and Cultural Journeys',
  destinations: 'Pakistan Adventure Travel Destinations',
  'travel-guides': 'Pakistan Travel Planning and Adventure Guides',
  'travel-essentials': 'Pakistan Travel Planning and Adventure Guides',
  blogs: 'Trekking, Mountaineering and Adventure Travel Articles',
};

function clean(value: string) {
  return value.replace(/[\r\n\t]+/g, ' ')
    .replace(/[\\[\]<>]/g, '')
    .trim();
}

const preferredTitles: Record<string, string> =
{
  "/travel-guides/trekking-adventure": "Pakistan Trekking and Adventure Guide",
  "/travel-guides/safety-preparation": "Mountain Safety and Trekking Preparation",
  "/travel-essentials/travel-safety-faqs": "Travel Safety FAQs",
  "/travel-essentials/permits-trekking-regulations": "Pakistan Trekking Permits and Regulations",
  "/travel-essentials/fitness-altitude-preparation": "Trekking Fitness and Altitude Preparation",
  "/travel-essentials/packing-equipment-guide": "Trekking Packing and Equipment Guide",
  "/": "Indus Trekking & Tour - Pakistan Adventure Travel",
  "/trekking": "Pakistan Trekking Tours",
  "/expeditions": "Pakistan Mountaineering Expeditions",
  "/climbing": "Pakistan Rock Climbing and Alpine Adventures",
  "/journeys": "Pakistan Adventure and Cultural Tours",
  "/destinations": "Northern Pakistan Adventure Destinations",
  "/faq": "Frequently Asked Questions",
  "/blogs": "Pakistan Adventure Travel Articles",
  "/travel-guides": "Pakistan Travel Guides",
  "/travel-essentials": "Pakistan Travel Essentials",
  "/travel-guides/destination-seasonal": "Pakistan Destination and Seasonal Travel Guide",
  "/travel-essentials/getting-here-around": "Getting to Pakistan and Local Transportation"
};

export async function GET() {
 await requireRuntime();

  try {
    const origin = siteOrigin();

    if (!origin) {
      return new Response('Site configuration unavailable.', {
        status: 503, headers,
      });
    }

    const entries = await getSitemapEntries(origin);
    const sections = new Map<string, string[]>();
    const seen = new Set<string>();

    for (const entry of entries) {
      const url = new URL(entry.loc);

      if (url.origin !== origin.origin || seen.has(url.href)) continue;
      seen.add(url.href);

      const parts = entry.path.split('/').filter(Boolean);
      const category = parts[0] === 'destinations' && parts.length > 1
        ? parts[1]
        : parts[0];

      const group = groups[category] || 'Indus Trekking & Tour - Company Information';
      const title = clean(preferredTitles[entry.path] || entry.title)
        || clean(entry.path);
      const description = clean(entry.description || '')
        .replace(/<[^>]*>/g, '')
        .slice(0, 300)
        .trim();

      const links = sections.get(group) || [];
      links.push(`- [${title}](${url.href})${description ? ": " + description : ""}`);
      sections.set(group, links);
    }

    const lines = [
      '# Indus Trekking & Tour',
      '',
      '> Indus Trekking & Tour is a Pakistan-based adventure travel company specializing in guided trekking, high-altitude expeditions, mountaineering, technical rock climbing and cultural tours across the Karakoram, Himalayas and northern Pakistan. Explore K2 Base Camp, Nanga Parbat, Broad Peak, Trango Towers, Hunza and Skardu with local adventure planning and support.',
      '',
      'This document lists official, public, indexable adventure travel resources for local and international travelers.',
      'Refer to the linked official pages for current itineraries, availability and travel requirements. Published prices and durations are indicative. Confirm pricing basis, group size, inclusions, permits and current availability through a written quotation.',
      '',
    ];

    const order = [
      'Indus Trekking & Tour - Company Information',
      'Mountaineering and High-Altitude Expeditions in Pakistan',
      'Guided Trekking Tours in Pakistan',
      'Rock Climbing and Alpine Climbing in Pakistan',
      'Pakistan Adventure Tours and Cultural Journeys',
      'Pakistan Adventure Travel Destinations',
      'Pakistan Travel Planning and Adventure Guides',
      'Trekking, Mountaineering and Adventure Travel Articles',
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