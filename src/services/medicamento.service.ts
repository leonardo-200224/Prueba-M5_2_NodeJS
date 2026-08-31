import { Medicamento } from '../models';
import { ApiError } from '../utils/ApiError';

export interface DatosMedicamento {
  nombre: string;
  descripcion: string;
  unidadMedida: string;
}

/** Lista únicamente los medicamentos activos */
export const listarMedicamentos = async () => {
  return Medicamento.findAll({ where: { activo: true }, order: [['id', 'ASC']] });
};

/** Busca un medicamento activo por su id, o lanza error 404 si no existe */
export const obtenerMedicamentoPorId = async (id: number): Promise<Medicamento> => {
  const medicamento = await Medicamento.findOne({ where: { id, activo: true } });
  if (!medicamento) {
    throw new ApiError(404, 'El medicamento solicitado no existe');
  }
  return medicamento;
};

/** Crea un nuevo medicamento */
export const crearMedicamento = async (datos: DatosMedicamento): Promise<Medicamento> => {
  const { nombre, descripcion, unidadMedida } = datos;

  if (!nombre || !descripcion || !unidadMedida) {
    throw new ApiError(400, 'Nombre, descripción y unidad de medida son obligatorios');
  }

  return Medicamento.create({ nombre, descripcion, unidadMedida });
};

/** Actualiza los datos de un medicamento existente */
export const actualizarMedicamento = async (id: number, datos: Partial<DatosMedicamento>): Promise<Medicamento> => {
  const medicamento = await obtenerMedicamentoPorId(id);
  await medicamento.update(datos);
  return medicamento;
};

/** Elimina lógicamente un medicamento marcándolo como inactivo */
export const eliminarMedicamento = async (id: number): Promise<void> => {
  const medicamento = await obtenerMedicamentoPorId(id);
  await medicamento.update({ activo: false });
};
