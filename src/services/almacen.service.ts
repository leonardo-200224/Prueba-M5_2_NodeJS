import { Almacen, Inventario, Medicamento } from '../models';
import { ApiError } from '../utils/ApiError';

export interface DatosAlmacen {
  nombre: string;
  ubicacion: string;
}

/** Lista únicamente los almacenes activos, incluyendo su inventario de medicamentos */
export const listarAlmacenes = async () => {
  return Almacen.findAll({
    where: { activo: true },
    order: [['id', 'ASC']],
    include: [{ model: Inventario, as: 'inventarios', include: [{ model: Medicamento, as: 'medicamento' }] }],
  });
};

/** Busca un almacén activo por su id, o lanza error 404 si no existe */
export const obtenerAlmacenPorId = async (id: number): Promise<Almacen> => {
  const almacen = await Almacen.findOne({ where: { id, activo: true } });
  if (!almacen) {
    throw new ApiError(404, 'El almacén solicitado no existe');
  }
  return almacen;
};

/** Crea un nuevo almacén */
export const crearAlmacen = async (datos: DatosAlmacen): Promise<Almacen> => {
  const { nombre, ubicacion } = datos;

  if (!nombre || !ubicacion) {
    throw new ApiError(400, 'Nombre y ubicación del almacén son obligatorios');
  }

  return Almacen.create({ nombre, ubicacion });
};

/** Actualiza los datos de un almacén existente */
export const actualizarAlmacen = async (id: number, datos: Partial<DatosAlmacen>): Promise<Almacen> => {
  const almacen = await obtenerAlmacenPorId(id);
  await almacen.update(datos);
  return almacen;
};

/** Elimina lógicamente un almacén marcándolo como inactivo */
export const eliminarAlmacen = async (id: number): Promise<void> => {
  const almacen = await obtenerAlmacenPorId(id);
  await almacen.update({ activo: false });
};

/** Establece (crea o actualiza) la cantidad disponible de un medicamento en un almacén */
export const establecerInventario = async (
  almacenId: number,
  medicamentoId: number,
  cantidadDisponible: number
): Promise<Inventario> => {
  await obtenerAlmacenPorId(almacenId);

  const medicamento = await Medicamento.findOne({ where: { id: medicamentoId, activo: true } });
  if (!medicamento) {
    throw new ApiError(404, 'El medicamento indicado no existe');
  }

  if (cantidadDisponible < 0) {
    throw new ApiError(400, 'La cantidad disponible no puede ser negativa');
  }

  const [inventario] = await Inventario.findOrCreate({
    where: { almacenId, medicamentoId },
    defaults: { almacenId, medicamentoId, cantidadDisponible },
  });

  if (inventario.cantidadDisponible !== cantidadDisponible) {
    await inventario.update({ cantidadDisponible });
  }

  return inventario;
};
