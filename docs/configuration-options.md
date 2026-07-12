# ⚙️ Configuration Reference

The options object can be passed to either `SwaggerAuto` or `setupSwagger`.

```typescript
import { setupSwagger, SwaggerAuto } from 'swagger-express-easy';

// Options format:
const options = {
  path: '/api-docs',
  watch: true,
  // ...
};
```

---

## 🎛️ Option Details

| Property Name | Type | Default | Description |
|---|---|---|---|
| `path` | `string` | `'/api-docs'` | The Express path/route where Swagger UI will be mounted and served. |
| `watch` | `boolean` | `false` | If set to `true`, the routes will be scanned and the Swagger specification rebuilt dynamically on every request to the `path` route. Great for hot-reloading development. |
| `basePath` | `string` | `'/'` | Path filter. Only routes starting with this prefix are included in the generated Swagger JSON. |
| `outputFile` | `string` | `'swagger-output.json'` | The output JSON file name containing the compiled OpenAPI 3.0 specification. |
| `outputDir` | `string` | `process.cwd()` | Directory target path where the compiled `outputFile` will be saved. |
| `endpointsRoutes` | `string[]` | *Autodetected* | An array of glob file patterns to scan for decorators, routes, and entity registrations (e.g. `['./src/**/*.ts']`). |
| `bearerAuth` | `boolean` | `true` | When `true`, automatically injects a JWT Bearer Auth definition (`securitySchemes`) into the Swagger document components. |
| `document` | `object` | *See below* | Customize default details in the OpenAPI document. |

---

## 📄 Customizing `document`

The `document` field allows overriding any standard OpenAPI root fields. By default, it will infer initial details from your workspace `package.json` file.

```typescript
const options = {
  document: {
    openapi: '3.0.3', // Override OpenAPI version
    info: {
      title: 'eCommerce Gateway API',
      version: '1.4.0',
      description: 'API routing for product distribution and transactions',
      contact: {
        name: 'Developer Support',
        email: 'dev@company.com'
      }
    },
    servers: [
      { url: 'https://api.production.com', description: 'Production Environment' },
      { url: 'http://localhost:3000', description: 'Local Development' }
    ]
  }
};
```
