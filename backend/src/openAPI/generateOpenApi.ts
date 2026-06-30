import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { healthCheckRegistry } from '../routes/healthCheckRouter';
import { characterRegistry } from '../routes/character/characterRouter';
import { campaignRegistry } from '../routes/campaign/campaignRouter';
import { inventoryRegistry } from '../routes/inventory/inventoryRouter';
import { basicStatsRegistry } from '../routes/basicStats/basicStatsRouter';
import { characterCreateRegistry } from '../routes/characterCreation/characterCreationRouter';
import { characterAbilityRegistry } from '../routes/characterAbility/characterAbilityRouter';
import z from 'zod';

export const openApiErrorResponseSchema = z.object({ error: z.string() });

export type OpenAPIDocument = ReturnType<OpenApiGeneratorV3['generateDocument']>;

export function generateOpenAPIDocument(): OpenAPIDocument {
  // add all registries to the OpenAPI generator
  const registry = new OpenAPIRegistry([
    healthCheckRegistry,
    characterRegistry,
    campaignRegistry,
    inventoryRegistry,
    basicStatsRegistry,
    characterCreateRegistry,
    characterAbilityRegistry,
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
