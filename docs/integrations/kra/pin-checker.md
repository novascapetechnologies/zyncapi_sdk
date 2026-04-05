# KRA PIN Checker

Validate a KRA PIN and retrieve taxpayer details including name, type, and status.

**Scope:** `kra:read`

## Endpoint

```
POST /v1/kra/pin-checker
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `pin` | string | Yes | KRA PIN (format: A/P + 9 digits + letter, e.g. `A744610021G`) |

### Example Request

```json
{
  "pin": "A744610021G"
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `pin` | string | The verified PIN |
| `taxpayerName` | string | Full name of the taxpayer |
| `taxpayerType` | string | `"Individual"` or `"Non Individual"` |
| `pinStatus` | string | `"Active"`, `"Suspended"`, `"Cancelled"`, or `"Stopped"` |
| `isValid` | boolean | Whether the PIN is valid and active |

### Example Response

```json
{
  "success": true,
  "data": {
    "pin": "A744610021G",
    "taxpayerName": "JOHN KAMAU DOE",
    "taxpayerType": "Individual",
    "pinStatus": "Active",
    "isValid": true
  },
  "meta": {
    "requestId": "550e8400-e29b-41d4-a716-446655440000",
    "environment": "sandbox",
    "responseTimeMs": 342
  }
}
```

## Code Examples

### SDK

```typescript
const result = await zync.kra.checkPin({ pin: "A744610021G" });

if (result.success && result.data.isValid) {
  console.log(`${result.data.taxpayerName} is active`);
}
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/kra/pin-checker \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{"pin": "A744610021G"}'
```

### JavaScript (fetch)

```javascript
const response = await fetch("https://api.zyncapi.com/v1/kra/pin-checker", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer zk_sandbox_your_key",
  },
  body: JSON.stringify({ pin: "A744610021G" }),
});

const data = await response.json();
```

### Python

```python
import requests

response = requests.post(
    "https://api.zyncapi.com/v1/kra/pin-checker",
    headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer zk_sandbox_your_key",
    },
    json={"pin": "A744610021G"},
)
data = response.json()
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | PIN format invalid (must be A/P + 9 digits + letter) |
| `AUTHENTICATION_ERROR` | 401 | Invalid API key |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `kra:read` scope |
| `UPSTREAM_ERROR` | 502 | KRA API returned an error or is unreachable |
