# Authentication

All ZyncAPI requests require an API key passed as a Bearer token in the `Authorization` header.

## API Keys

API keys are created in the [ZyncAPI Dashboard](https://zyncapi.com/dashboard/api-keys) and are scoped to your organization.

### Key Format

| Environment | Prefix | Example |
|-------------|--------|---------|
| Sandbox | `zk_sandbox_` | `zk_sandbox_a1b2c3d4e5f6...` |
| Production | `zk_live_` | `zk_live_x9y8z7w6v5u4...` |

The key prefix determines which environment your requests target. Sandbox keys hit sandbox endpoints (free, for testing); live keys hit production endpoints.

### Security

- Keys are **hashed before storage** — they cannot be retrieved after creation
- The full key is shown **only once** when created
- Store keys securely (environment variables, secrets manager)
- Never commit keys to source control

### Using Your Key

**SDK:**
```typescript
const zync = new ZyncAPI({
  apiKey: process.env.ZYNCAPI_KEY,
});
```

**REST:**
```bash
curl -H "Authorization: Bearer zk_sandbox_your_key_here" \
  https://api.zyncapi.com/v1/kra/pin-checker
```

## Scopes

API keys have scopes that control which integrations and operations they can access.

| Scope | Description |
|-------|-------------|
| `kra:read` | KRA PIN checker, invoice checker |
| `kra:write` | KRA tax filing (TOT, WHT, Nil returns) |
| `mpesa:stkpush` | M-PESA STK Push |
| `mpesa:c2b` | M-PESA C2B register/simulate |
| `mpesa:b2c` | M-PESA B2C payments |
| `mpesa:b2b` | M-PESA B2B payments |
| `mpesa:reversal` | M-PESA reversals |
| `mpesa:status` | M-PESA transaction status queries |
| `mpesa:balance` | M-PESA account balance |
| `flw:*` | Flutterwave (all operations) |
| `etims:*` | eTIMS (all operations) |
| `sha:*` | SHA (all operations) |
| `glovo:*` | Glovo (all operations) |

If a request requires a scope your key doesn't have, the API returns:

```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_SCOPE",
    "message": "API key missing required scope: kra:write"
  }
}
```

## Key Management

- **Create** keys in Dashboard > API Keys
- **Revoke** keys immediately if compromised
- **Rotate** keys regularly — create a new key, update your app, then revoke the old key
- Use **separate keys** for sandbox and production
- Use **minimal scopes** — only grant what each key needs
