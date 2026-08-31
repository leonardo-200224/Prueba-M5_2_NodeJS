import { NextFunction, Request, Response } from 'express';

type ControladorAsync = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

/**
 * Envuelve un controlador asíncrono para capturar cualquier error y pasarlo al middleware
 * de manejo de errores, evitando repetir try/catch en cada controlador.
 */
export const catchAsync = (controlador: ControladorAsync) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    controlador(req, res, next).catch(next);
  };
};
