# Quickstart

Get your first ZyncAPI call working in under 5 minutes.

## 1. Get an API Key

1. Sign up at [zyncapi.com](https://zyncapi.com)
2. Complete onboarding — create your organization
3. Go to **Dashboard > API Keys** and create a new key
4. Copy the key (it's only shown once). It looks like `zk_sandbox_abc123...`

## 2. Install the SDK

```bash
npm install @zyncapi/sdk
```

## 3. Make Your First Call

```typescript
import ZyncAPI from "@zyncapi/sdk";

const zync = new ZyncAPI({
  apiKey: "zk_sandbox_your_key_here",
});

// Check a KRA PIN
const result = await zync.kra.checkPin({ pin: "A744610021G" });

if (result.success) {
  console.log(result.data);
  // {
  //   pin: "A744610021G",
  //   taxpayerName: "JOHN KAMAU DOE",
  //   taxpayerType: "Individual",
  //   pinStatus: "Active",
  //   isValid: true
  // }
} else {
  console.error(result.error);
}
```

## 3b. Using the REST API Directly

```bash
curl -X POST https://api.zyncapi.com/v1/kra/pin-checker \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key_here" \
  -d '{"pin": "A744610021G"}'
```

## 4. Response Format

Every ZyncAPI response follows the same structure:

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "environment": "sandbox",
    "responseTimeMs": 342
  }
}
```

On error:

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

## Next Steps

- [Authentication](authentication.md) — Understand API keys and scopes
- [Environments](environments.md) — Learn about sandbox vs production
- [Error Handling](error-handling.md) — Handle errors gracefully
- Browse the [Integration Reference](../README.md#integration-reference)
