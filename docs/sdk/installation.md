# SDK Installation

## Requirements

- Node.js 18+ (uses native `fetch`)
- TypeScript 5+ (optional, for type safety)

## Install

```bash
npm install @zyncapi/sdk
```

```bash
yarn add @zyncapi/sdk
```

```bash
pnpm add @zyncapi/sdk
```

## Basic Usage

```typescript
import ZyncAPI from "@zyncapi/sdk";

const zync = new ZyncAPI({
  apiKey: process.env.ZYNCAPI_KEY!,
});

// All integrations are available as properties
const result = await zync.kra.checkPin({ pin: "A744610021G" });
```

## CommonJS

```javascript
const { ZyncAPI } = require("@zyncapi/sdk");

const zync = new ZyncAPI({
  apiKey: process.env.ZYNCAPI_KEY,
});
```

## Types-Only Import

If you only need the types (e.g., for a separate validation layer):

```typescript
import type { PinCheckRequest, ZyncApiResponse } from "@zyncapi/sdk";
```

Or install the types package directly:

```bash
npm install @zyncapi/types
```
