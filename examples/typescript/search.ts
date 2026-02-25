/**
 * search.ts
 * Search Threads content using the thredly API — top results, recent, and profiles.
 *
 * Usage:
 *   THREDLY_API_KEY=your-api-key QUERY="AI research" npx ts-node examples/typescript/search.ts
 */

const API_BASE = process.env.THREDLY_API_URL || 'https://thredly.dev/api';
const API_KEY = process.env.THREDLY_API_KEY || 'your-api-key';
const QUERY = process.env.QUERY || 'AI research';

const headers = { 'x-api-key': API_KEY };

async function search(endpoint: 'top' | 'recent' | 'profiles', query: string): Promise<unknown> {
  const url = new URL(`${API_BASE}/search/${endpoint}`);
  url.searchParams.set('q', query);

  const res = await fetch(url.toString(), { headers });

  if (!res.ok) {
    throw new Error(`Search /${endpoint} failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

async function main(): Promise<void> {
  console.log(`Searching Threads for: "${QUERY}"\n`);

  const [top, recent, profiles] = await Promise.all([
    search('top', QUERY),
    search('recent', QUERY),
    search('profiles', QUERY),
  ]);

  console.log('--- Top Results ---');
  console.log(JSON.stringify(top, null, 2));

  console.log('\n--- Recent Results ---');
  console.log(JSON.stringify(recent, null, 2));

  console.log('\n--- Profile Results ---');
  console.log(JSON.stringify(profiles, null, 2));
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
