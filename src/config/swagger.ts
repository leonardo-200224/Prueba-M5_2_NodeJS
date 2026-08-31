import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';

/** Configuración de Swagger/OpenAPI generada a partir de los comentarios JSDoc en las rutas */
const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'RiwiMediCare Plus - API de abastecimiento',
      version: '1.0.0',
      description:
        'API REST para administrar clínicas, almacenes, medicamentos y solicitudes de abastecimiento de RiwiMediCare Plus.',
    },
    servers: [{ url: '/api', description: 'Servidor base de la API' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [path.join(__dirname, '..', 'routes', '*.{ts,js}')],
};

export const swaggerSpec = swaggerJSDoc(options);
