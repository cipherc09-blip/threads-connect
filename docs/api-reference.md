# API Reference

> For the full interactive documentation, visit [thredly.dev/docs](https://thredly.dev/docs).

## Authentication

All requests require an `x-api-key` header:

```
x-api-key: your-api-key
```

Get your API key at [thredly.dev](https://thredly.dev).

## Base URL

```
https://thredly.dev/api
```

## Endpoints

### User

| Method | Path | Description |
|--------|------|-------------|
| GET | `/user/info` | Resolve username to userId and basic profile |
| GET | `/user/:userId` | Full user profile |
| GET | `/user/:userId/posts` | User's posts (cursor-paginated) |
| GET | `/user/:userId/reposts` | User's reposts (cursor-paginated) |
| GET | `/user/:userId/replies` | User's replies (cursor-paginated) |
| GET | `/user/:userId/followers` | User's followers (cursor-paginated) |
| GET | `/user/:userId/following` | Accounts user follows (cursor-paginated) |
| GET | `/user/:userId/media` | Media-only posts (cursor-paginated) |

**Query Parameters (list endpoints)**

| Parameter | Type | Description |
|-----------|------|-------------|
| `cursor` | string | Pagination cursor from previous response |
| `limit` | number | Results per page (default: 20, max: 50) |

### Post

| Method | Path | Description |
|--------|------|-------------|
| GET | `/post/id-by-url` | Resolve a Threads URL to a postId |
| GET | `/post/:postId` | Full post details |
| GET | `/post/:postId/related` | Related posts |
| GET | `/post/:postId/comments` | Post comments (cursor-paginated) |
| GET | `/post/:postId/activity` | Engagement activity |
| GET | `/post/:postId/impressions` | Impression metrics |

### Search

| Method | Path | Description |
|--------|------|-------------|
| GET | `/search/top` | Top results for a query |
| GET | `/search/recent` | Most recent results for a query |
| GET | `/search/profiles` | User profiles matching a query |

**Query Parameters (search endpoints)**

| Parameter | Type | Description |
|-----------|------|-------------|
| `q` | string | Search query (required) |
| `cursor` | string | Pagination cursor |

## Pagination

All list endpoints use cursor-based pagination. When a response includes `nextCursor`, pass it as the `cursor` parameter in your next request.

```json
{
  "data": [...],
  "nextCursor": "abc123xyz",
  "hasMore": true
}
```

## Error Responses

```json
{
  "error": "User not found",
  "status": 404
}
```

| Status | Meaning |
|--------|---------|
| 400 | Bad request — missing or invalid parameters |
| 401 | Unauthorized — invalid or missing API key |
| 404 | Not found |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

## Rate Limits

Rate limits depend on your plan. Check response headers:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1708900000
```

For full documentation, SDK reference, and interactive playground, visit [thredly.dev/docs](https://thredly.dev/docs).
