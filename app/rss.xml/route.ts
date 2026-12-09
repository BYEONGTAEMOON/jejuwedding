import { getContentUpdatedAt, getSiteContent } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { homeDescription, homeTitle, SITE_NAME, SITE_PUBLISHED, SITE_URL } from '@/lib/seo';

// RSS for Naver Search Advisor: the fair page, with the same title and description it
// uses. Naver rejects items without pubDate, so it carries the last admin save.

const escapeXml = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);

// RFC 822, e.g. "Tue, 20 Oct 2026 05:42:00 GMT".
const rfc822 = (iso: string) => new Date(iso).toUTCString();

export async function GET() {
    const [content, updated] = await Promise.all([
        getSiteContent(DEFAULT_REGION),
        getContentUpdatedAt(DEFAULT_REGION),
    ]);
    const updatedAt = rfc822(updated ?? SITE_PUBLISHED);
    const description = escapeXml(homeDescription(content));

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${description}</description>
    <language>ko</language>
    <lastBuildDate>${updatedAt}</lastBuildDate>
    <item>
      <title>${escapeXml(homeTitle(content))}</title>
      <link>${SITE_URL}/</link>
      <guid isPermaLink="true">${SITE_URL}/</guid>
      <description>${description}</description>
      <pubDate>${updatedAt}</pubDate>
    </item>
  </channel>
</rss>
`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
