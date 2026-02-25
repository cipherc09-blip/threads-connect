/**
 * bulk-posts.ts
 * Collect all posts from a Threads user using cursor-based pagination.
 *
 * Usage:
 *   THREDLY_API_KEY=your-api-key USER_ID=12345 npx ts-node examples/typescript/bulk-posts.ts
 */

const API_BASE = process.env.THREDLY_API_URL || 'https://thredly.dev/api';
const API_KEY = process.env.THREDLY_API_KEY || 'your-api-key';
const USER_ID = process.env.USER_ID || '12345';

const headers = { 'x-api-key': API_KEY };

interface Post {
  id: string;
  text: string;
  timestamp: number;
}

interface PostsResponse {
  posts: Post[];
  nextCursor: string | null;
}

async function fetchPage(userId: string, cursor?: string): Promise<PostsResponse> {
  const url = new URL(`${API_BASE}/user/${userId}/posts`);
  if (cursor) url.searchParams.set('cursor', cursor);

  const res = await fetch(url.toString(), { headers });

  if (!res.ok) {
    throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<PostsResponse>;
}

async function collectAllPosts(userId: string, maxPages = 10): Promise<Post[]> {
  const allPosts: Post[] = [];
  let cursor: string | undefined;
  let page = 0;

  console.log(`Fetching posts for userId: ${userId}`);

  do {
    const { posts, nextCursor } = await fetchPage(userId, cursor);
    allPosts.push(...posts);
    cursor = nextCursor ?? undefined;
    page++;

    console.log(`Page ${page}: fetched ${posts.length} posts (total: ${allPosts.length})`);

    // Respect API rate limits
    if (cursor) await new Promise((r) => setTimeout(r, 300));
  } while (cursor && page < maxPages);

  return allPosts;
}

collectAllPosts(USER_ID)
  .then((posts) => {
    console.log(`\nDone. Collected ${posts.length} posts total.`);
    console.log(JSON.stringify(posts.slice(0, 3), null, 2)); // preview first 3
  })
  .catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
