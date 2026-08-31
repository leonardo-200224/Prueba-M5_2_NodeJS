/** Roles disponibles para los usuarios del sistema */
export type RolUsuario = 'ADMINISTRADOR' | 'GESTOR_SOLICITUDES';

/** Estados posibles del ciclo de vida de una solicitud de abastecimiento */
export type EstadoSolicitud = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA' | 'ENTREGADA' | 'CANCELADA';

/** Transiciones de estado permitidas: la clave es el estado actual y el valor los estados a los que puede pasar */
export const TRANSICIONES_ESTADO_SOLICITUD: Record<EstadoSolicitud, EstadoSolicitud[]> = {
  PENDIENTE: ['APROBADA', 'RECHAZADA', 'CANCELADA'],
  APROBADA: ['ENTREGADA', 'CANCELADA'],
  RECHAZADA: [],
  ENTREGADA: [],
  CANCELADA: [],
};

/** Datos que el middleware de autenticación adjunta a la petición a partir del JWT */
export interface UsuarioAutenticado {
  id: number;
  email: string;
  rol: RolUsuario;
}
