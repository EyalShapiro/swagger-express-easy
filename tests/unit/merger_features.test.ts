import express from 'express';
import { cleanAndMergeGhostPaths, injectSchemas } from '../../lib/core/merger';
import { defineSchema, clearSchemas } from '../../lib/swagger/schemas';
import type { SwaggerDocument } from '../../lib/types/swagger';
import type { ResolvedSwaggerConfig } from '../../lib/types/internal';

describe('Merger Features', () => {
  beforeEach(() => {
    clearSchemas();
  });

  test('injectSchemas should inject registered schemas into components.schemas', () => {
    defineSchema('User', {
      id: { type: 'string', required: true, example: 'usr_123' },
      name: { type: 'string', required: true, example: 'Eyal' },
    });

    const doc: SwaggerDocument = {
      openapi: '3.0.0',
      info: { title: 'Test API', version: '1.0.0' },
      paths: {},
    };

    injectSchemas(doc);

    expect(doc.components).toBeDefined();
    expect(doc.components?.schemas).toBeDefined();
    const schemas = doc.components?.schemas;
    expect(schemas?.User).toBeDefined();
    expect((schemas?.User as any)?.properties?.id?.type).toBe('string');
  });

  test('cleanAndMergeGhostPaths should merge ghost paths into live paths and remove the ghosts', () => {
    const app = express();

    // Register a live route:
    app.get('/api/users/:id', (req, res) => {
      res.json({ ok: true });
    });

    // Mock doc that swagger-autogen produces
    const doc: SwaggerDocument = {
      openapi: '3.0.0',
      info: { title: 'Test API', version: '1.0.0' },
      paths: {
        '/{id}': { get: { description: 'Static description from comments', tags: ['Users'] } },
      },
    };

    const config: ResolvedSwaggerConfig = {
      outputFile: 'swagger.json',
      caseSensitive: false,
      basePath: '',
      tagsOrder: [],
    };

    cleanAndMergeGhostPaths(doc, app, config);

    // /{id} should be deleted
    expect(doc.paths).toBeDefined();
    if (doc.paths) {
      expect(doc.paths['/{id}']).toBeUndefined();

      // /api/users/{id} should exist and contain the merged metadata
      expect(doc.paths['/api/users/{id}']).toBeDefined();
      expect(doc.paths['/api/users/{id}']?.get).toBeDefined();
      expect(doc.paths['/api/users/{id}']?.get?.description).toBe(
        'Static description from comments',
      );
      expect(doc.paths['/api/users/{id}']?.get?.tags).toContain('Users');
    }
  });
});
