import express, { Application } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.middleware';
import './models';

/** Construye y configura la aplicación Express (separado de server.ts para facilitar las pruebas) */
export const crearApp = (): Application => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use('/api', routes);

  app.get('/', (_req, res) => {
    res.json({ mensaje: 'API RiwiMediCare Plus activa. Documentación disponible en /api-docs' });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
