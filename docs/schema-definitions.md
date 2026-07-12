# 🔷 Schema & Entity Definitions

To avoid duplicating model properties, `swagger-express-easy` provides helper methods to register reusable component schemas (referred to as **Entities**). Once defined, they appear under "Schemas" in the Swagger UI and can be reused via references.

---

## 1. Registering Standard Schemas: `defineSchema`

Register a generic component schema using `defineSchema`.

```typescript
import { defineSchema } from 'swagger-express-easy';

defineSchema('Product', {
  id: { type: 'integer', required: true, example: 101 },
  title: { type: 'string', required: true, example: 'Wireless Mouse' },
  price: { type: 'number', required: true, example: 29.99 },
  inStock: { type: 'boolean', required: false, example: true }
}, 'Product model schema');
```

---

## 2. TypeScript-Safe Schemas: `defineEntity<T>`

`defineEntity` matches your schema properties configuration with a TypeScript interface or type, ensuring compile-time validation.

```typescript
import { defineEntity } from 'swagger-express-easy';

interface User {
  id: number;
  username: string;
  isActive: boolean;
}

defineEntity<User>('User', {
  id: { type: 'integer', required: true, example: 1 },
  username: { type: 'string', required: true, example: 'john_doe' },
  isActive: { type: 'boolean', required: true, example: true }
}, 'User entity with typescript type verification');
```

---

## 3. Schema Inference from Example Mock Data: `defineEntityFromExample`

Instead of writing properties manually, you can infer property names and types directly from a JavaScript/TypeScript mock data object.

```typescript
import { defineEntityFromExample } from 'swagger-express-easy';

const mockOrder = {
  orderId: 'ORD-99882',
  amount: 150.50,
  itemsCount: 3,
  tags: ['fragile', 'express'],
  isPaid: true
};

// Infers orderId as string, amount as number, tags as array, isPaid as boolean
defineEntityFromExample('Order', mockOrder, 'Order schema inferred from code mock example');
```

---

## 4. Reusing Schemas: `schemaRef`

Generate an OpenAPI `$ref` string pointing to the registered schema components in your route configurations using `schemaRef`.

```typescript
import { withSwagger, schemaRef } from 'swagger-express-easy';

export const getProduct = withSwagger(
  {
    method: 'get',
    path: '/products/{id}',
    params: {
      id: { type: 'integer', required: true }
    },
    responses: {
      200: {
        description: 'Return matching product data',
        content: {
          'application/json': {
            schema: { $ref: schemaRef('Product') }
          }
        }
      }
    }
  },
  (req, res) => { /* logic */ }
);
```

---

## 5. Shorthand Helpers: `defineResponseProperties`

If you want to construct a response schema matching all fields of an entity and mark all fields as `required: true` by default, use `defineResponseProperties`:

```typescript
import { defineResponseProperties } from 'swagger-express-easy';

const baseProperties = {
  id: { type: 'integer', example: 1 },
  name: { type: 'string', example: 'item' }
};

// Returns all properties with required: true
const responseSchema = defineResponseProperties(baseProperties);
```
