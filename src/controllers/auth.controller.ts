import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { registrarUsuario, iniciarSesion } from '../services/auth.service';

/** Registra un nuevo usuario (administrador o gestor de solicitudes). No requiere autenticación */
export const registrar = catchAsync(async (req: Request, res: Response) => {
  const usuario = await registrarUsuario(req.body);
  res.status(201).json({ mensaje: 'Usuario registrado correctamente', usuario });
});

/** Autentica un usuario existente y retorna un JWT */
export const login = catchAsync(async (req: Request, res: Response) => {
  const resultado = await iniciarSesion(req.body);
  res.status(200).json({ mensaje: 'Inicio de sesión exitoso', ...resultado });
});
