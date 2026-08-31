import { NextFunction, Request, Response } from 'express';
import { verificarToken } from '../utils/jwt.util';
import { ApiError } from '../utils/ApiError';
import { RolUsuario } from '../interfaces/types';

/**
 * Middleware de autenticación: exige un header "Authorization: Bearer <token>" válido.
 * Si el token es correcto, adjunta los datos del usuario a `req.usuario`.
 */
export const autenticar = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'No se proporcionó un token de autenticación');
  }

  const token = authHeader.split(' ')[1];

  try {
    req.usuario = verificarToken(token);
    next();
  } catch {
    throw new ApiError(401, 'Token inválido o expirado');
  }
};

/**
 * Middleware de autorización: exige que el usuario autenticado tenga uno de los roles permitidos.
 * Debe usarse siempre después de `autenticar`.
 */
export const autorizar = (...rolesPermitidos: RolUsuario[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.usuario) {
      throw new ApiError(401, 'Usuario no autenticado');
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      throw new ApiError(403, 'No tienes permisos para acceder a este recurso');
    }

    next();
  };
};
