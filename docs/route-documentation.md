# 🛣️ Route Documentation & Annotation

In `swagger-express-easy`, you document API endpoints directly within your route/controller files. You can use decorators (for classes), wrapper functions (for standard route handlers), or direct function calls.

---

## 1. Class Decorator: `@SwaggerRoute`

If you organize your controller endpoints within ES6/TypeScript classes, you can use the `@SwaggerRoute` method decorator.

### Example

```typescript
import { Request, Response } from 'express';
import { SwaggerRoute } from 'swagger-express-easy';

export class UserController {
  @SwaggerRoute({
    method: 'get',
    path: '/api/users',
    tags: ['Users'],
    description: { summary: 'Get list of users', text: 'Returns all registered users in the database.' },
    responses: {
      200: { description: 'Successful response' }
    }
  })
  async getAllUsers(req: Request, res: Response) {
    res.json([{ id: 1, name: 'Alice' }]);
  }
}
```

---

## 2. Handler Wrapper: `withSwagger`

For traditional, functional Express apps, typescript decorators are not supported on standard/anonymous functions. For these use cases, use the `withSwagger` wrapper function. It registers your route with Swagger and returns the handler function unchanged.

### Strong TypeScript Type Safety

`withSwagger` can infer request body types, granting full IDE autocompletion for `req.body` inside your handler.

#### Example: Basic Usage
```typescript
import { withSwagger } from 'swagger-express-easy';

export const getStatus = withSwagger(
  {
    method: 'get',
    path: '/api/status',
    tags: ['System'],
    description: { summary: 'System Status check' }
  },
  (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  }
);
```

#### Example: Type-Safe Body Inference
```typescript
import { withSwagger } from 'swagger-express-easy';

interface CreateUserDto {
  username: string;
  email: string;
}

export const createUser = withSwagger<CreateUserDto>(
  {
    method: 'post',
    path: '/api/users',
    tags: ['Users'],
    body: {
      username: { type: 'string', required: true, example: 'john_doe' },
      email: { type: 'string', required: true, example: 'john@example.com' }
    }
  },
  (req, res) => {
    // req.body is strongly typed as CreateUserDto!
    const { username, email } = req.body; 
    res.status(201).json({ id: 2, username, email });
  }
);
```

---

## 3. Direct Function: `createSwaggerRoute`

If you prefer separating documentation entirely from your logic code, you can use the programmatic `createSwaggerRoute` helper.

```typescript
import { createSwaggerRoute } from 'swagger-express-easy';

createSwaggerRoute({
  method: 'delete',
  path: '/api/users/{id}',
  tags: ['Users'],
  params: {
    id: { type: 'integer', required: true, description: 'The ID of the user to delete' }
  },
  responses: {
    204: { description: 'User deleted successfully' }
  }
});
```

---

## 📝 SwaggerRouteDefinition Parameters

Each method of documentation accepts a config object matching the `SwaggerRouteDefinition` type:

| Field | Type | Description |
|---|---|---|
| `method` | `string` | HTTP verb: `'get'`, `'post'`, `'put'`, `'delete'`, etc. |
| `path` | `string` | Express route path. Parameters should be represented as `{paramName}`. |
| `description` | `{ summary?: string, text?: string }` | A short summary and a detailed description text. |
| `tags` | `string[]` | OpenAPI grouping tags for Swagger UI. |
| `security` | `Array<Record<string, string[]>>` | Custom security requirements override. |
| `body` | `object` | OpenAPI Request body properties schema or schema reference. |
| `params` | `Record<string, Schema>` | Path parameters schema/details. |
| `query` | `Record<string, Schema>` | Query parameters schema/details. |
| `headers` | `Record<string, Schema>` | Header parameters schema/details. |
| `cookies` | `Record<string, Schema>` | Cookie parameters schema/details. |
| `responses` | `Record<string | number, Response>` | Map of status code to response description and body schema. |
| `deprecated` | `boolean` | Mark the endpoint as deprecated. |

### Documenting Query and Path Parameters

Instead of manually crafting full OpenAPI arrays, you can use the `query` and `params` shorthand options:

```typescript
export const searchProducts = withSwagger(
  {
    method: 'get',
    path: '/products',
    query: {
      q: { type: 'string', required: true, description: 'Search term' },
      limit: { type: 'integer', required: false, description: 'Max items to return' }
    }
  },
  (req, res) => { /* logic */ }
);
```
