import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import * as clinicaService from '../services/clinica.service';

/** Lista todas las clínicas activas */
export const listar = catchAsync(async (_req: Request, res: Response) => {
  const clinicas = await clinicaService.listarClinicas();
  res.status(200).json(clinicas);
});

/** Obtiene una clínica por su id */
export const obtenerPorId = catchAsync(async (req: Request, res: Response) => {
  const clinica = await clinicaService.obtenerClinicaPorId(Number(req.params.id));
  res.status(200).json(clinica);
});

/** Registra una nueva clínica (valida NIT único) */
export const crear = catchAsync(async (req: Request, res: Response) => {
  const clinica = await clinicaService.crearClinica(req.body);
  res.status(201).json(clinica);
});

/** Actualiza los datos de una clínica existente */
export const actualizar = catchAsync(async (req: Request, res: Response) => {
  const clinica = await clinicaService.actualizarClinica(Number(req.params.id), req.body);
  res.status(200).json(clinica);
});

/** Elimina lógicamente una clínica (la marca como inactiva) */
export const eliminar = catchAsync(async (req: Request, res: Response) => {
  await clinicaService.eliminarClinica(Number(req.params.id));
  res.status(200).json({ mensaje: 'Clínica eliminada correctamente' });
});
