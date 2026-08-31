import { Solicitud, Clinica, Medicamento, Almacen, Inventario, Usuario } from '../models';
import { ApiError } from '../utils/ApiError';
import { EstadoSolicitud, TRANSICIONES_ESTADO_SOLICITUD } from '../interfaces/types';

export interface DatosCrearSolicitud {
  clinicaId: number;
  medicamentoId: number;
  almacenId: number;
  cantidadSolicitada: number;
  usuarioSolicitanteId: number;
  observaciones?: string;
}

const INCLUDES_SOLICITUD = [
  { model: Clinica, as: 'clinica' },
  { model: Medicamento, as: 'medicamento' },
  { model: Almacen, as: 'almacen' },
  { model: Usuario, as: 'usuarioSolicitante', attributes: ['id', 'nombre', 'email'] },
];

/**
 * Crea una solicitud de abastecimiento validando la existencia de la clínica, el medicamento,
 * el almacén y que exista inventario suficiente para cubrir la cantidad pedida.
 * La solicitud nace en estado PENDIENTE y no descuenta inventario todavía: el descuento
 * ocurre cuando la solicitud pasa a estado ENTREGADA.
 */
export const crearSolicitud = async (datos: DatosCrearSolicitud): Promise<Solicitud> => {
  const { clinicaId, medicamentoId, almacenId, cantidadSolicitada, usuarioSolicitanteId, observaciones } = datos;

  if (cantidadSolicitada === undefined || cantidadSolicitada <= 0) {
    throw new ApiError(400, 'La cantidad solicitada debe ser mayor a cero');
  }

  const clinica = await Clinica.findOne({ where: { id: clinicaId, activo: true } });
  if (!clinica) {
    throw new ApiError(404, 'La clínica indicada no existe');
  }

  const medicamento = await Medicamento.findOne({ where: { id: medicamentoId, activo: true } });
  if (!medicamento) {
    throw new ApiError(404, 'El medicamento indicado no existe');
  }

  const almacen = await Almacen.findOne({ where: { id: almacenId, activo: true } });
  if (!almacen) {
    throw new ApiError(404, 'El almacén indicado no existe');
  }

  const inventario = await Inventario.findOne({ where: { almacenId, medicamentoId } });
  if (!inventario || inventario.cantidadDisponible < cantidadSolicitada) {
    throw new ApiError(400, 'El almacén no tiene inventario suficiente del medicamento solicitado');
  }

  return Solicitud.create({
    clinicaId,
    medicamentoId,
    almacenId,
    cantidadSolicitada,
    usuarioSolicitanteId,
    observaciones: observaciones ?? null,
  });
};

/** Retorna todas las solicitudes cuyo estado aún no es un estado final (RECHAZADA, ENTREGADA o CANCELADA) */
export const listarSolicitudesActivas = async () => {
  return Solicitud.findAll({
    where: { estado: ['PENDIENTE', 'APROBADA'] },
    include: INCLUDES_SOLICITUD,
    order: [['id', 'DESC']],
  });
};

/** Retorna el historial completo de solicitudes de una clínica específica */
export const listarHistorialPorClinica = async (clinicaId: number) => {
  const clinica = await Clinica.findOne({ where: { id: clinicaId, activo: true } });
  if (!clinica) {
    throw new ApiError(404, 'La clínica indicada no existe');
  }

  return Solicitud.findAll({
    where: { clinicaId },
    include: INCLUDES_SOLICITUD,
    order: [['id', 'DESC']],
  });
};

/** Retorna el historial completo de todas las solicitudes registradas en el sistema */
export const listarHistorialCompleto = async () => {
  return Solicitud.findAll({ include: INCLUDES_SOLICITUD, order: [['id', 'DESC']] });
};

/** Busca una solicitud por su id, o lanza error 404 si no existe */
export const obtenerSolicitudPorId = async (id: number): Promise<Solicitud> => {
  const solicitud = await Solicitud.findByPk(id, { include: INCLUDES_SOLICITUD });
  if (!solicitud) {
    throw new ApiError(404, 'La solicitud indicada no existe');
  }
  return solicitud;
};

/**
 * Cambia el estado de una solicitud respetando la máquina de estados definida en
 * TRANSICIONES_ESTADO_SOLICITUD. Si la solicitud pasa a ENTREGADA, descuenta el inventario.
 */
export const cambiarEstadoSolicitud = async (id: number, nuevoEstado: EstadoSolicitud): Promise<Solicitud> => {
  const solicitud = await Solicitud.findByPk(id);
  if (!solicitud) {
    throw new ApiError(404, 'La solicitud indicada no existe');
  }

  const estadosPermitidos = TRANSICIONES_ESTADO_SOLICITUD[solicitud.estado];
  if (!estadosPermitidos.includes(nuevoEstado)) {
    throw new ApiError(
      400,
      `No se puede cambiar el estado de "${solicitud.estado}" a "${nuevoEstado}". Estados permitidos: ${
        estadosPermitidos.length ? estadosPermitidos.join(', ') : 'ninguno (estado final)'
      }`
    );
  }

  if (nuevoEstado === 'ENTREGADA') {
    const inventario = await Inventario.findOne({
      where: { almacenId: solicitud.almacenId, medicamentoId: solicitud.medicamentoId },
    });

    if (!inventario || inventario.cantidadDisponible < solicitud.cantidadSolicitada) {
      throw new ApiError(400, 'El almacén ya no tiene inventario suficiente para entregar esta solicitud');
    }

    await inventario.update({ cantidadDisponible: inventario.cantidadDisponible - solicitud.cantidadSolicitada });
  }

  await solicitud.update({ estado: nuevoEstado });
  return obtenerSolicitudPorId(solicitud.id);
};

/** Elimina lógicamente una solicitud marcándola como CANCELADA */
export const eliminarSolicitud = async (id: number): Promise<void> => {
  await cambiarEstadoSolicitud(id, 'CANCELADA');
};
