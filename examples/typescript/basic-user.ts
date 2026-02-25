/**
 * basic-user.ts
 * Fetch a Threads user profile using the thredly API.
 *
 * Usage:
 *   THREDLY_API_KEY=your-api-key npx ts-node examples/typescript/basic-user.ts
 */

const API_BASE = process.env.THREDLY_API_URL || 'https://thredly.dev/api';
const API_KEY = process.env.THREDLY_API_KEY || 'your-api-key';

const headers = { 'x-api-key': API_KEY };

async function getUser(username: string): Promise<void> {
  // Step 1: Resolve username → userId
  const infoRes = await fetch(`${API_BASE}/user/info?username=${encodeURIComponent(username)}`, {
    headers,
  });

  if (!infoRes.ok) {
    throw new Error(`Failed to fetch user info: ${infoRes.status} ${infoRes.statusText}`);
  }

  const info = await infoRes.json() as { userId: string; username: string };
  console.log(`Resolved @${username} → userId: ${info.userId}`);

  // Step 2: Get full profile
  const profileRes = await fetch(`${API_BASE}/user/${info.userId}`, { headers });

  if (!profileRes.ok) {
    throw new Error(`Failed to fetch profile: ${profileRes.status} ${profileRes.statusText}`);
  }

  const profile = await profileRes.json();
  console.log(JSON.stringify(profile, null, 2));
}

getUser('zuck').catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
