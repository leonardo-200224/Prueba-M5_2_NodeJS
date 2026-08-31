import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import * as solicitudService from '../services/solicitud.service';
import { ApiError } from '../utils/ApiError';

/** Registra una nueva solicitud de abastecimiento a nombre del usuario autenticado */
export const crear = catchAsync(async (req: Request, res: Response) => {
  if (!req.usuario) {
    throw new ApiError(401, 'Usuario no autenticado');
  }

  const solicitud = await solicitudService.crearSolicitud({
    ...req.body,
    usuarioSolicitanteId: req.usuario.id,
  });
  res.status(201).json(solicitud);
});

/** Lista las solicitudes en estado PENDIENTE o APROBADA */
export const listarActivas = catchAsync(async (_req: Request, res: Response) => {
  const solicitudes = await solicitudService.listarSolicitudesActivas();
  res.status(200).json(solicitudes);
});

/** Lista el historial completo de solicitudes de todas las clínicas */
export const listarHistorialCompleto = catchAsync(async (_req: Request, res: Response) => {
  const solicitudes = await solicitudService.listarHistorialCompleto();
  res.status(200).json(solicitudes);
});

/** Lista el historial de solicitudes de una clínica específica */
export const listarHistorialPorClinica = catchAsync(async (req: Request, res: Response) => {
  const solicitudes = await solicitudService.listarHistorialPorClinica(Number(req.params.clinicaId));
  res.status(200).json(solicitudes);
});

/** Obtiene una solicitud por su id */
export const obtenerPorId = catchAsync(async (req: Request, res: Response) => {
  const solicitud = await solicitudService.obtenerSolicitudPorId(Number(req.params.id));
  res.status(200).json(solicitud);
});

/** Cambia el estado de una solicitud siguiendo la máquina de estados permitida */
export const cambiarEstado = catchAsync(async (req: Request, res: Response) => {
  const solicitud = await solicitudService.cambiarEstadoSolicitud(Number(req.params.id), req.body.estado);
  res.status(200).json(solicitud);
});

/** Cancela (elimina lógicamente) una solicitud */
export const eliminar = catchAsync(async (req: Request, res: Response) => {
  await solicitudService.eliminarSolicitud(Number(req.params.id));
  res.status(200).json({ mensaje: 'Solicitud cancelada correctamente' });
});
