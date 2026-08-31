import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import * as medicamentoService from '../services/medicamento.service';

/** Lista todos los medicamentos activos */
export const listar = catchAsync(async (_req: Request, res: Response) => {
  const medicamentos = await medicamentoService.listarMedicamentos();
  res.status(200).json(medicamentos);
});

/** Obtiene un medicamento por su id */
export const obtenerPorId = catchAsync(async (req: Request, res: Response) => {
  const medicamento = await medicamentoService.obtenerMedicamentoPorId(Number(req.params.id));
  res.status(200).json(medicamento);
});

/** Registra un nuevo medicamento */
export const crear = catchAsync(async (req: Request, res: Response) => {
  const medicamento = await medicamentoService.crearMedicamento(req.body);
  res.status(201).json(medicamento);
});

/** Actualiza los datos de un medicamento existente */
export const actualizar = catchAsync(async (req: Request, res: Response) => {
  const medicamento = await medicamentoService.actualizarMedicamento(Number(req.params.id), req.body);
  res.status(200).json(medicamento);
});

/** Elimina lógicamente un medicamento (lo marca como inactivo) */
export const eliminar = catchAsync(async (req: Request, res: Response) => {
  await medicamentoService.eliminarMedicamento(Number(req.params.id));
  res.status(200).json({ mensaje: 'Medicamento eliminado correctamente' });
});
