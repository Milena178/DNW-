import express, { type Request, type Response } from 'express';
import { generateOpenAPIDocument } from './generateOpenApi';
import swaggerUi from 'swagger-ui-express';

export const openApiRouter = express.Router();
const openApiDocument = generateOpenAPIDocument();

openApiRouter.get('/swagger.json', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(openApiDocument);
});

openApiRouter.use('/', swaggerUi.serve, swaggerUi.setup(openApiDocument));
