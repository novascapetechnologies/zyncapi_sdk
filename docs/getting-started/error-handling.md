# Error Handling

All ZyncAPI errors follow a consistent format. The HTTP status code and `error.code` field tell you what went wrong.

## Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "KRA PIN must start with A or P, followed by 9 digits, ending with a letter"
  },
  "meta": {
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "environment": "sandbox",
    "responseTimeMs": 12
  }
}
```

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Request body failed validation (missing/invalid fields) |
| `AUTHENTICATION_ERROR` | 401 | Missing, invalid, or revoked API key |
| `INSUFFICIENT_SCOPE` | 403 | API key doesn't have the required scope |
| `INTEGRATION_NOT_ENABLED` | 403 | Integration not enabled for your organization |
| `INTEGRATION_NOT_FOUND` | 404 | Integration slug doesn't exist |
| `NOT_FOUND` | 404 | Requested resource doesn't exist |
| `METHOD_NOT_ALLOWED` | 405 | HTTP method not supported for this endpoint |
| `RATE_LIMITED` | 429 | Too many requests (per-second rate limit) |
| `USAGE_LIMIT_EXCEEDED` | 429 | Monthly API call limit reached for your plan |
| `CREDENTIAL_ERROR` | 502 | Integration credentials are missing or invalid |
| `UPSTREAM_ERROR` | 502 | The upstream API (KRA, M-PESA, etc.) returned an error |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

## Handling Errors with the SDK

```typescript
import ZyncAPI, { ZyncAPIError } from "@zyncapi/sdk";

const zync = new ZyncAPI({ apiKey: "zk_sandbox_..." });

try {
  const result = await zync.kra.checkPin({ pin: "INVALID" });
  console.log(result.data);
} catch (err) {
  if (err instanceof ZyncAPIError) {
    console.error(`Error [${err.code}]: ${err.message}`);
    console.error(`HTTP Status: ${err.status}`);
    console.error(`Request ID: ${err.requestId}`);

    // Handle specific errors
    switch (err.code) {
      case "VALIDATION_ERROR":
        // Fix the request parameters
        break;
      case "AUTHENTICATION_ERROR":
        // Check your API key
        break;
      case "INSUFFICIENT_SCOPE":
        // Create a key with the required scope
        break;
      case "USAGE_LIMIT_EXCEEDED":
        // Upgrade your plan
        break;
      case "UPSTREAM_ERROR":
        // Retry after a delay — the upstream provider may be down
        break;
    }
  }
}
```

## Handling Errors with REST

```bash
# Check the HTTP status code and parse the JSON body
response=$(curl -s -w "\n%{http_code}" -X POST \
  https://api.zyncapi.com/v1/kra/pin-checker \
  -H "Authorization: Bearer zk_sandbox_..." \
  -H "Content-Type: application/json" \
  -d '{"pin": "INVALID"}')

status=$(echo "$response" | tail -1)
body=$(echo "$response" | sed '$d')

if [ "$status" != "200" ]; then
  echo "Error: $body"
fi
```

## Request ID

Every response includes a `requestId` in the `meta` field. Include this when contacting support — it allows us to trace the exact request through our systems.

## Retry Strategy

| Error | Retry? | Notes |
|-------|--------|-------|
| `VALIDATION_ERROR` | No | Fix the request |
| `AUTHENTICATION_ERROR` | No | Fix your API key |
| `INSUFFICIENT_SCOPE` | No | Update key scopes in dashboard |
| `RATE_LIMITED` | Yes | Back off and retry after 1-2 seconds |
| `UPSTREAM_ERROR` | Yes | Retry with exponential backoff (1s, 2s, 4s) |
| `INTERNAL_ERROR` | Yes | Retry once; if persistent, contact support |
