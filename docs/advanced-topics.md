# 🛠️ Advanced Topics

This section covers multi-instance application setups, file uploads (`multipart/form-data`), and configuring custom Express middlewares with Swagger.

---

## 1. Multi-App isolation (Multi-Instance)

If your architecture runs multiple Express servers or API gateways inside a single Node.js process (e.g. multi-tenant configurations or microservice emulation), you can isolate their routes by passing different configs to `SwaggerAuto`.

```typescript
import express from 'express';
import { SwaggerAuto } from 'swagger-express-easy';

const app1 = express();
const app2 = express();

const swaggerApp1 = new SwaggerAuto(app1, {
  path: '/api-docs',
  basePath: 'api/v1', // Filter endpoints starting with api/v1
  outputFile: './swagger-app1.json',
  endpointsRoutes: ['./src/app1/**/*.ts']
});

const swaggerApp2 = new SwaggerAuto(app2, {
  path: '/api-docs',
  basePath: 'api/v2', // Filter endpoints starting with api/v2
  outputFile: './swagger-app2.json',
  endpointsRoutes: ['./src/app2/**/*.ts']
});

async function main() {
  await Promise.all([
    swaggerApp1.setup(),
    swaggerApp2.setup()
  ]);

  app1.listen(3001);
  app2.listen(3002);
}

main();
```

---

## 2. File Upload Documentation (`multipart/form-data`)

When accepting files with middlewares like `multer`, declare the request body content schema type as `multipart/form-data` with `format: 'binary'`.

```typescript
import multer from 'multer';
import { withSwagger } from 'swagger-express-easy';

const upload = multer({ dest: 'uploads/' });

export const uploadAvatar = withSwagger(
  {
    method: 'post',
    path: '/users/avatar',
    tags: ['Uploads'],
    requestBody: {
      content: {
        'multipart/form-data': {
          schema: {
            type: 'object',
            properties: {
              avatar: { type: 'string', format: 'binary', description: 'User profile picture' }
            }
          }
        }
      }
    }
  },
  upload.single('avatar'),
  (req, res) => {
    res.json({ success: true, file: req.file?.filename });
  }
);
```

---

## 3. Serving Swagger UI manually via `customSwaggerMiddleware`

If you want to configure custom routing parameters or serve Swagger UI with custom authentication / logic, you can use the low-level `customSwaggerMiddleware` export.

```typescript
import express from 'express';
import { customSwaggerMiddleware } from 'swagger-express-easy';

const app = express();

// A custom middleware to check permissions before showing docs
app.use('/docs', (req, res, next) => {
  if (req.query.secret === 'super-secret') {
    next();
  } else {
    res.status(403).send('Forbidden');
  }
}, customSwaggerMiddleware({
  document: {
    openapi: '3.0.0',
    info: { title: 'Protected API', version: '1.0.0' },
    paths: {}
  }
}));
```
