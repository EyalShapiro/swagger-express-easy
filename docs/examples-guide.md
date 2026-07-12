# 🏃 Examples Guide

The repository includes ready-to-run examples demonstrating how to use `swagger-express-easy` under different scenarios.

---

## 🏗️ Monorepo Setup

Before running any example, ensure you install dependencies from the repository root:

```bash
# In the project root directory
npm install
```

---

## 🗂️ Available Examples

Here is the list of available examples inside the [`example/`](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/example) directory:

### 1. Simple Routers (`simple-routers`)
- **Description**: Demonstrates how to use `setupSwagger` in a traditional functional Express router layout. It registers route documentation using `withSwagger` alongside other middlewares.
- **Run command**:
  ```bash
  cd example/simple-routers
  npm install
  npm run dev
  ```
- **Files of interest**:
  - [index.ts](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/example/simple-routers/src/index.ts): Sets up server, applies routes, and triggers `setupSwagger()`.
  - [routes/index.ts](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/example/simple-routers/src/routes/index.ts): Declares route groups.

### 2. Class-Based Controllers (`class-based`)
- **Description**: Demonstrates method annotation using the `@SwaggerRoute` decorator inside ES6/TypeScript controllers.
- **Run command**:
  ```bash
  cd example/class-based
  npm install
  npm run dev
  ```
- **Files of interest**:
  - [user.controller.ts](file:///d:/Eyal/Codes/projectsGit/swagger-express-easy/example/class-based/src/controllers/user.controller.ts): Annotates endpoints inside a class.

### 3. Isolated Multi-App (`multi-app`)
- **Description**: Shows how to run two Express instances (App 1 and App 2) on different ports, keeping their Swagger routes completely isolated using separate `SwaggerAuto` instances.
- **Run command**:
  ```bash
  cd example/multi-app
  npm install
  npm run dev
  ```

### 4. File upload (`multer-upload`)
- **Description**: An integration with the `multer` package, demonstrating how to define `multipart/form-data` request bodies for binary uploads.
- **Run command**:
  ```bash
  cd example/multer-upload
  npm install
  npm run dev
  ```

### 5. CommonJS Compatibility (`commonjs`)
- **Description**: Demonstrates how to load and use `swagger-express-easy` in Javascript projects using standard `require()` statements (CommonJS).
- **Run command**:
  ```bash
  cd example/commonjs
  npm install
  npm run dev
  ```

### 6. Huge Example API (`huge-example`)
- **Description**: A comprehensive setup containing a large-scale API with dozens of schemas, complex parameters, pagination query definitions, error statuses, and advanced tags. Excellent starting point for larger microservices.
- **Run command**:
  ```bash
  cd example/huge-example
  npm install
  npm run dev
  ```

### 7. MAUI Integration (`maui`)
- **Description**: Integration demonstration featuring custom configuration setups.
- **Run command**:
  ```bash
  cd example/maui
  npm install
  npm run dev
  ```

### 8. File API (`file-api`)
- **Description**: Integration testing or usage with static and dynamic file paths.
- **Run command**:
  ```bash
  cd example/file-api
  npm install
  npm run dev
  ```
