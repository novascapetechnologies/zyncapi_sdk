# Environments

ZyncAPI supports two environments: **sandbox** and **production**.

## Sandbox

- Free, unlimited test calls
- Uses mock/test credentials for underlying integrations
- Key prefix: `zk_sandbox_`
- Safe to use for development and integration testing

### Sandbox-Specific Behavior

| Integration | Sandbox Notes |
|-------------|---------------|
| KRA | Test PINs: `A744610021G`, `A521040203F`, `P318295670X` |
| M-PESA | Uses Safaricom sandbox; test phone: `254708374149` |
| Flutterwave | Uses Flutterwave test mode; test card: `5531886652142950` |
| eTIMS | Uses KRA eTIMS sandbox with test device credentials |
| SHA | Uses DHA sandbox environment |
| Glovo | Uses Glovo staging environment |

## Production

- Billed based on your organization's plan
- Uses real credentials for underlying integrations
- Key prefix: `zk_live_`
- Real transactions — use with care

## How Environment is Determined

The environment is automatically determined by your API key prefix:

```
zk_sandbox_abc123  →  sandbox
zk_live_xyz789     →  production
```

There's no separate environment parameter — just use the right key.

### SDK Example

```typescript
// Sandbox
const zyncDev = new ZyncAPI({ apiKey: "zk_sandbox_..." });

// Production
const zyncProd = new ZyncAPI({ apiKey: "zk_live_..." });
```

## Integration Credentials

Some integrations require your organization to provide credentials (e.g., M-PESA consumer key/secret, Flutterwave secret key). These are configured per-environment in the dashboard:

1. Go to **Dashboard > Integrations > [Integration] > Settings**
2. Enter sandbox credentials and production credentials separately
3. The correct set is used automatically based on your API key

For integrations with **platform-managed credentials** (KRA, eTIMS, SHA), no additional setup is needed — ZyncAPI handles authentication with the upstream provider.

## Response Metadata

Every response includes the environment in its metadata:

```json
{
  "meta": {
    "environment": "sandbox",
    "requestId": "...",
    "responseTimeMs": 342
  }
}
```
