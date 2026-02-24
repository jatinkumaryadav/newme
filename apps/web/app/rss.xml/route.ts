export async function GET() {
  const xml = `<?xml version="1.0"?><rss version="2.0"><channel><title>Newme Listings</title></channel></rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml' } });
}
