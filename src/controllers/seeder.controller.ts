import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sembrarDesdeArchivo } from '../services/seeder.service';
import { ApiError } from '../utils/ApiError';

/** Recibe un archivo JSON vía multer y lo carga en la tabla indicada por el parámetro `tipo` */
export const cargarSeed = catchAsync(async (req: Request, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, 'Debes adjuntar un archivo JSON en el campo "archivo"');
  }

  const resultado = await sembrarDesdeArchivo(req.params.tipo, req.file.buffer);
  res.status(201).json({ mensaje: `Datos de "${req.params.tipo}" cargados correctamente`, ...resultado });
});
