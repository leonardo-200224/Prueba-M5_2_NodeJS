import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import * as almacenService from '../services/almacen.service';

/** Lista todos los almacenes activos junto con su inventario */
export const listar = catchAsync(async (_req: Request, res: Response) => {
  const almacenes = await almacenService.listarAlmacenes();
  res.status(200).json(almacenes);
});

/** Obtiene un almacén por su id */
export const obtenerPorId = catchAsync(async (req: Request, res: Response) => {
  const almacen = await almacenService.obtenerAlmacenPorId(Number(req.params.id));
  res.status(200).json(almacen);
});

/** Registra un nuevo almacén */
export const crear = catchAsync(async (req: Request, res: Response) => {
  const almacen = await almacenService.crearAlmacen(req.body);
  res.status(201).json(almacen);
});

/** Actualiza los datos de un almacén existente */
export const actualizar = catchAsync(async (req: Request, res: Response) => {
  const almacen = await almacenService.actualizarAlmacen(Number(req.params.id), req.body);
  res.status(200).json(almacen);
});

/** Elimina lógicamente un almacén (lo marca como inactivo) */
export const eliminar = catchAsync(async (req: Request, res: Response) => {
  await almacenService.eliminarAlmacen(Number(req.params.id));
  res.status(200).json({ mensaje: 'Almacén eliminado correctamente' });
});

/** Establece la cantidad disponible de un medicamento en un almacén */
export const actualizarInventario = catchAsync(async (req: Request, res: Response) => {
  const { medicamentoId, cantidadDisponible } = req.body;
  const inventario = await almacenService.establecerInventario(
    Number(req.params.id),
    Number(medicamentoId),
    Number(cantidadDisponible)
  );
  res.status(200).json(inventario);
});
