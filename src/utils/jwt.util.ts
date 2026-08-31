import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { UsuarioAutenticado } from '../interfaces/types';

/** Genera un JWT firmado con la información básica del usuario autenticado */
export const generarToken = (payload: UsuarioAutenticado): string => {
  return jwt.sign(payload, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  } as SignOptions);
};

/** Verifica un JWT y retorna su contenido decodificado. Lanza error si es inválido o expiró */
export const verificarToken = (token: string): UsuarioAutenticado => {
  return jwt.verify(token, env.jwt.secret) as UsuarioAutenticado;
};
