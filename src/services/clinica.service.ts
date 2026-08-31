import { Clinica } from '../models';
import { ApiError } from '../utils/ApiError';

export interface DatosClinica {
  nombre: string;
  nit: string;
  direccion: string;
  telefono: string;
  responsable: string;
}

/** Lista únicamente las clínicas activas (no eliminadas lógicamente) */
export const listarClinicas = async () => {
  return Clinica.findAll({ where: { activo: true }, order: [['id', 'ASC']] });
};

/** Busca una clínica activa por su id, o lanza error 404 si no existe */
export const obtenerClinicaPorId = async (id: number): Promise<Clinica> => {
  const clinica = await Clinica.findOne({ where: { id, activo: true } });
  if (!clinica) {
    throw new ApiError(404, 'La clínica solicitada no existe');
  }
  return clinica;
};

/** Crea una clínica validando que su NIT no esté registrado previamente */
export const crearClinica = async (datos: DatosClinica): Promise<Clinica> => {
  const { nombre, nit, direccion, telefono, responsable } = datos;

  if (!nombre || !nit || !direccion || !telefono || !responsable) {
    throw new ApiError(400, 'Todos los campos de la clínica son obligatorios');
  }

  const clinicaExistente = await Clinica.findOne({ where: { nit } });
  if (clinicaExistente) {
    throw new ApiError(409, 'Ya existe una clínica registrada con ese NIT');
  }

  return Clinica.create({ nombre, nit, direccion, telefono, responsable });
};

/** Actualiza los datos de una clínica existente */
export const actualizarClinica = async (id: number, datos: Partial<DatosClinica>): Promise<Clinica> => {
  const clinica = await obtenerClinicaPorId(id);

  if (datos.nit && datos.nit !== clinica.nit) {
    const nitEnUso = await Clinica.findOne({ where: { nit: datos.nit } });
    if (nitEnUso) {
      throw new ApiError(409, 'Ya existe una clínica registrada con ese NIT');
    }
  }

  await clinica.update(datos);
  return clinica;
};

/** Elimina lógicamente una clínica marcándola como inactiva */
export const eliminarClinica = async (id: number): Promise<void> => {
  const clinica = await obtenerClinicaPorId(id);
  await clinica.update({ activo: false });
};
