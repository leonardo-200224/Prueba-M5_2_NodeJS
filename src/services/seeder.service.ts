import bcrypt from 'bcryptjs';
import { Usuario, Clinica, Almacen, Medicamento, Inventario } from '../models';
import { ApiError } from '../utils/ApiError';

export type TipoSeed = 'usuarios' | 'clinicas' | 'almacenes' | 'medicamentos' | 'inventarios';

const TIPOS_VALIDOS: TipoSeed[] = ['usuarios', 'clinicas', 'almacenes', 'medicamentos', 'inventarios'];

/** Convierte el buffer subido por multer en un arreglo de objetos JSON, validando su formato */
const parsearArchivoJson = (buffer: Buffer): unknown[] => {
  let contenido: unknown;

  try {
    contenido = JSON.parse(buffer.toString('utf-8'));
  } catch {
    throw new ApiError(400, 'El archivo enviado no contiene un JSON válido');
  }

  if (!Array.isArray(contenido)) {
    throw new ApiError(400, 'El JSON debe ser un arreglo de registros');
  }

  return contenido;
};

/**
 * Procesa un archivo JSON cargado por multer y lo inserta en la tabla correspondiente,
 * actuando como un Seeder ejecutado vía HTTP. Ignora duplicados cuando aplica.
 */
export const sembrarDesdeArchivo = async (tipo: string, buffer: Buffer): Promise<{ insertados: number }> => {
  if (!TIPOS_VALIDOS.includes(tipo as TipoSeed)) {
    throw new ApiError(400, `Tipo de siembra inválido. Valores permitidos: ${TIPOS_VALIDOS.join(', ')}`);
  }

  const registros = parsearArchivoJson(buffer);

  switch (tipo as TipoSeed) {
    case 'usuarios': {
      const registrosConHash = await Promise.all(
        (registros as Array<{ nombre: string; email: string; password: string; rol: string }>).map(
          async (usuario) => ({ ...usuario, password: await bcrypt.hash(usuario.password, 10) })
        )
      );
      const creados = await Usuario.bulkCreate(registrosConHash as never[], { ignoreDuplicates: true });
      return { insertados: creados.length };
    }
    case 'clinicas': {
      const creados = await Clinica.bulkCreate(registros as never[], { ignoreDuplicates: true });
      return { insertados: creados.length };
    }
    case 'almacenes': {
      const creados = await Almacen.bulkCreate(registros as never[], { ignoreDuplicates: true });
      return { insertados: creados.length };
    }
    case 'medicamentos': {
      const creados = await Medicamento.bulkCreate(registros as never[], { ignoreDuplicates: true });
      return { insertados: creados.length };
    }
    case 'inventarios': {
      const creados = await Inventario.bulkCreate(registros as never[], { ignoreDuplicates: true });
      return { insertados: creados.length };
    }
    default:
      throw new ApiError(400, 'Tipo de siembra inválido');
  }
};
