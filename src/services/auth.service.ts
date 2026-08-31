import bcrypt from 'bcryptjs';
import { Usuario } from '../models';
import { ApiError } from '../utils/ApiError';
import { generarToken } from '../utils/jwt.util';
import { RolUsuario } from '../interfaces/types';

export interface DatosRegistro {
  nombre: string;
  email: string;
  password: string;
  rol: RolUsuario;
}

export interface DatosLogin {
  email: string;
  password: string;
}

const ROLES_VALIDOS: RolUsuario[] = ['ADMINISTRADOR', 'GESTOR_SOLICITUDES'];

/** Registra un nuevo usuario validando los datos enviados. No requiere autenticación previa */
export const registrarUsuario = async (datos: DatosRegistro) => {
  const { nombre, email, password, rol } = datos;

  if (!nombre || !email || !password || !rol) {
    throw new ApiError(400, 'Nombre, email, password y rol son obligatorios');
  }

  if (!ROLES_VALIDOS.includes(rol)) {
    throw new ApiError(400, `Rol inválido. Los roles permitidos son: ${ROLES_VALIDOS.join(', ')}`);
  }

  const usuarioExistente = await Usuario.findOne({ where: { email } });
  if (usuarioExistente) {
    throw new ApiError(409, 'Ya existe un usuario registrado con ese email');
  }

  const passwordHasheado = await bcrypt.hash(password, 10);
  const usuario = await Usuario.create({ nombre, email, password: passwordHasheado, rol });

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
  };
};

/** Valida las credenciales de un usuario y retorna un JWT si son correctas */
export const iniciarSesion = async (datos: DatosLogin) => {
  const { email, password } = datos;

  if (!email || !password) {
    throw new ApiError(400, 'Email y password son obligatorios');
  }

  const usuario = await Usuario.findOne({ where: { email, activo: true } });
  if (!usuario) {
    throw new ApiError(401, 'Credenciales inválidas');
  }

  const passwordValido = await bcrypt.compare(password, usuario.password);
  if (!passwordValido) {
    throw new ApiError(401, 'Credenciales inválidas');
  }

  const token = generarToken({ id: usuario.id, email: usuario.email, rol: usuario.rol });

  return { token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } };
};
