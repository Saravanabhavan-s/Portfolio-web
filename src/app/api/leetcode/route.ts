// LeetCode blocks browser (CORS) requests, so the heatmap reads it through this route.
// Response is cached at Vercel's edge for an hour.
export const dynamic = 'force-dynamic';

const USERNAME = 'saravana_bhavan';

const QUERY = `query userCalendar($username: String!) {
  matchedUser(username: $username) {
    userCalendar { streak totalActiveDays submissionCalendar }
  }
}`;

export async function GET() {
  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        referer: `https://leetcode.com/u/${USERNAME}/`,
        'user-agent': 'Mozilla/5.0 (portfolio activity widget)',
      },
      body: JSON.stringify({ query: QUERY, variables: { username: USERNAME } }),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`leetcode ${res.status}`);
    const json = await res.json();
    const cal = json?.data?.matchedUser?.userCalendar;
    if (!cal) throw new Error('no calendar');

    // { unixSeconds: count } → { 'YYYY-MM-DD': count }
    const raw: Record<string, number> = JSON.parse(cal.submissionCalendar || '{}');
    const days: Record<string, number> = {};
    for (const [ts, count] of Object.entries(raw)) {
      days[new Date(Number(ts) * 1000).toISOString().slice(0, 10)] = count;
    }

    return Response.json(
      {
        username: USERNAME,
        streak: cal.streak ?? 0,
        activeDays: cal.totalActiveDays ?? 0,
        total: Object.values(days).reduce((a, b) => a + b, 0),
        days,
      },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502, headers: { 'Cache-Control': 'public, s-maxage=300' } });
  }
}
