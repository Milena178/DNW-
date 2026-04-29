import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { healthCheckRegistry } from '../routes/healthCheckRouter';
import { testRegistry } from '../routes/testRouter';
import { characterRegistry } from '../routes/character/character.router';
import { campaignRegistry } from '../routes/campaign/campaign.router';

export type OpenAPIDocument = ReturnType<OpenApiGeneratorV3['generateDocument']>;

export function generateOpenAPIDocument(): OpenAPIDocument {
  // add all registries to the OpenAPI generator
  const registry = new OpenAPIRegistry([
    healthCheckRegistry,
    testRegistry,
    characterRegistry,
    campaignRegistry,
  ]);
  const generator = new OpenApiGeneratorV3(registry.definitions);

  return generator.generateDocument({
    openapi: '3.0.0',
    info: {
      version: '1.0.0',
      title: 'Swagger API',
    },
    externalDocs: {
      description: 'View the raw OpenAPI Specification in JSON format',
      url: '/swagger.json',
    },
  });
}
