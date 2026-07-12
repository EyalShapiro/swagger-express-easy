# 📖 Swagger Express Easy Documentation Hub

Welcome to the comprehensive documentation for **swagger-express-easy**. This hub contains detailed guides, API references, configuration tables, and hands-on examples to help you document your Express APIs using OpenAPI 3.0 effortlessly.

---

## 🗂️ Table of Contents

### 1. [Getting Started](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/getting-started.md)
- Installation and basic setup.
- Comparison: `SwaggerAuto` (Object-Oriented/Watch Mode) vs. `setupSwagger` (Functional).

### 2. [Route Documentation & Annotation](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/route-documentation.md)
- Learn how to document your endpoints using decorators and wrapper functions.
- Class Decorator: `@SwaggerRoute`.
- Functional Wrapper: `withSwagger` (including strong TypeScript type-safety for requests and bodies).
- Direct Registration: `createSwaggerRoute`.
- How to define Path/Query parameters, request bodies, headers, and security options.

### 3. [Schema & Entity Definitions](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/schema-definitions.md)
- Register reusable OpenAPI component schemas to keep your documentation DRY.
- `defineSchema`: Registering standard schemas.
- `defineEntity<T>`: Creating TypeScript type-safe entity definitions.
- `defineEntityFromExample`: Inferring schemas automatically from mock data/examples.
- `schemaRef`: Referencing defined schemas using `$ref`.
- Utility helpers like `defineResponseProperties`.

### 4. [Advanced Topics](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/advanced-topics.md)
- **Multi-App Setup**: Run multiple independent Swagger instances in a single Node.js process.
- **File Uploads**: Setting up `multipart/form-data` with Multer.
- **Custom Middleware**: Utilizing `customSwaggerMiddleware` to serve UI with custom flows.

### 5. [Configuration Reference](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/configuration-options.md)
- A complete list of options you can pass to `SwaggerAuto` and `setupSwagger`.

### 6. [Examples Guide](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/docs/examples-guide.md)
- Detailed breakdown of each folder in the [example/](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/example) directory.
- Quick commands to run them locally.
