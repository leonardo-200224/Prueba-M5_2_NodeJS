import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';

/** Middleware final que centraliza el formato de las respuestas de error de toda la API */
export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ mensaje: err.message });
    return;
  }

  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
};

/** Middleware para rutas no encontradas */
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({ mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
};
