# 🚀 Getting Started

This guide explains how to install and integrate `swagger-express-easy` into your Node.js/Express application.

---

## 📦 Installation

Install the package via npm:

```bash
npm install swagger-express-easy
```

---

## 🚦 Integration Strategies

`swagger-express-easy` offers two main integration patterns depending on your architectural preferences.

### Option A: `SwaggerAuto` (Object-Oriented, Recommended)

The `SwaggerAuto` class (also exported as `Swagger` or `SwaggerManager`) is an OOP-based interface. It supports **Watch Mode**, which automatically monitors and regenerates swagger configurations dynamically on requests.

```typescript
import express from 'express';
import { SwaggerAuto } from 'swagger-express-easy';

const app = express();

// Initialize the SwaggerAuto manager
const swagger = new SwaggerAuto(app, {
  path: '/api-docs',            // URL path to serve the UI
  watch: true,                  // Re-evaluate routes on every Swagger UI page load (great for dev)
  endpointsRoutes: ['./src/routes/**/*.ts', './src/routes/**/*.js'], // Paths to scan for Swagger metadata
});

async function bootstrap() {
  // Setup Swagger routes & UI middleware
  await swagger.setup();
  
  app.listen(3000, () => {
    console.log('🚀 Server running on http://localhost:3000');
    console.log('📖 Swagger UI running on http://localhost:3000/api-docs');
  });
}

bootstrap();
```

### Option B: `setupSwagger` (Functional Helper)

A functional wrapper that handles the instantiation and setup of Swagger in a single call. This is ideal for smaller projects or quick testing.

```typescript
import express from 'express';
import { setupSwagger } from 'swagger-express-easy';
import { myRouter } from './routes';

const app = express();
app.use('/api', myRouter);

setupSwagger(app, {
  path: '/swagger',
  watch: false,
  endpointsRoutes: ['./src/index.ts'],
  document: {
    info: {
      title: 'My Custom API',
      version: '2.1.0',
      description: 'API documented via setupSwagger',
    },
  },
  outputFile: './swagger-spec.json',
});

app.listen(3000);
```

---

## 🔍 How Route Discovery Works

Under the hood, `swagger-express-easy` recursively scans the directories matched by the glob patterns in `endpointsRoutes`. 
When it loads these files, any decorators or wrappers like `@SwaggerRoute` or `withSwagger` register their configuration definitions to a central registry. 

These registrations are compiled into an OpenAPI 3.0 specification which is:
1. Written to disk as defined in `outputFile` (defaults to `swagger-output.json`).
2. Served by a Swagger UI middleware at the URL specified by `path`.
