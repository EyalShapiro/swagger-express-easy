import swaggerAutogenFactory from 'swagger-autogen';
import path from 'path';
import type { SwaggerExpressApp } from '../types/express';

import type { ResolvedSwaggerConfig } from '../types/internal';
import type { SwaggerDocument } from '../types/swagger';
import { readJsonFile, writeJsonFile } from '../utils/fs-helper';
import { printSummary } from '../utils/logger';
import { resolveEndpoints } from './endpoints';
import {
  mergeDynamicRoutes,
  mergeManualRoutes,
  injectSecuritySchemes,
  injectSchemas,
  cleanAndMergeGhostPaths,
} from './merger';

const DEFAULT_SWAGGER_ROUTE_FILES = [
  './src/app.ts',
  './src/app.js',

  './src/**/*.router.ts',
  './src/**/*.router.js',

  './src/**/*router.ts',
  './src/**/*router.js',

  './src/**/*routes.ts',
  './src/**/*routes.js',

  './src/routers/**/*.ts',
  './src/routers/**/*.js',
];

/**
 * Runs swagger-autogen on resolved endpoints and ensures the document has a valid version.
 *
 * @param {string} fullPath - The absolute path of the swagger output JSON file.
 * @param {ResolvedSwaggerConfig} config - Fully resolved Swagger configuration.
 * @returns {Promise<SwaggerDocument>} The loaded base swagger document.
 */
async function runSwaggerAutogen(
  fullPath: string,
  config: ResolvedSwaggerConfig,
): Promise<SwaggerDocument> {
  const autogenOptions = {
    openapi: '3.0.0',
    autoHeaders: true,
    autoBody: true,
    autoQuery: true,
    autoResponse: true,
    disableLogs: true,
  };

  const isDefaultList = !config?.endpointsRoutes;
  const rawEndpoints = config?.endpointsRoutes || DEFAULT_SWAGGER_ROUTE_FILES;
  const endpoints = resolveEndpoints(rawEndpoints, isDefaultList);

  // Suppress swagger-autogen console output temporarily to avoid spam
  const originalConsoleLog = console.log;
  console.log = () => {};
  try {
    await swaggerAutogenFactory(autogenOptions)(fullPath, endpoints, config?.document ?? {});
  } finally {
    console.log = originalConsoleLog;
  }

  const doc: SwaggerDocument = readJsonFile<SwaggerDocument>(fullPath) ?? {};
  if (!doc?.openapi) doc.openapi = '3.0.0';

  return doc;
}

/**
 * Generates the final OpenAPI document by:
 * 1. Running `swagger-autogen` for comment-based annotations.
 * 2. Scanning the live Express app for dynamically registered routes.
 * 3. Merging manual route definitions from `SwaggerRouteStore`.
 * 4. Injecting security schemes from the resolved config.
 *
 * @param {SwaggerExpressApp} app - The Express application instance.
 * @param {ResolvedSwaggerConfig} config - Fully resolved Swagger configuration.
 * @returns {Promise<SwaggerDocument>} The generated OpenAPI 3.0 document.
 * @example
 * const doc = await generateDocument(app, buildSwaggerConfig({ outputFile: './swagger.json' }));
 */
export async function generateDocument(
  app: SwaggerExpressApp,
  config: ResolvedSwaggerConfig,
): Promise<SwaggerDocument> {
  const fullPath = path.resolve(process.cwd(), config?.outputFile ?? 'swagger.json');

  const doc = await runSwaggerAutogen(fullPath, config);

  mergeDynamicRoutes(doc, app, config?.caseSensitive ?? false);

  mergeManualRoutes(doc, config?.caseSensitive ?? false);

  cleanAndMergeGhostPaths(doc, app, config);

  injectSchemas(doc);

  injectSecuritySchemes(doc, config?.security);

  writeJsonFile(fullPath, doc);

  const routeCount = Object.values(doc.paths || {}).reduce(
    (acc, methods) => acc + Object.keys(methods || {}).length,
    0,
  );

  printSummary({
    routeCount,
    swaggerPath: config.basePath || '/api-docs',
    outputFile: fullPath,
  });

  return doc;
}
