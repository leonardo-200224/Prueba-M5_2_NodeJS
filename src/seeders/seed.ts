import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { sequelize, Usuario, Clinica, Almacen, Medicamento, Inventario } from '../models';

const RUTA_SEED_DATA = path.join(__dirname, '..', '..', 'seed-data');

/** Lee y parsea un archivo JSON de la carpeta seed-data */
const leerJson = <T>(archivo: string): T => {
  const contenido = fs.readFileSync(path.join(RUTA_SEED_DATA, archivo), 'utf-8');
  return JSON.parse(contenido) as T;
};

interface UsuarioSeed {
  nombre: string;
  email: string;
  password: string;
  rol: 'ADMINISTRADOR' | 'GESTOR_SOLICITUDES';
}

/** Puebla la base de datos con los datos base necesarios para probar la API */
const ejecutarSeeders = async (): Promise<void> => {
  await sequelize.authenticate();
  await sequelize.sync();

  const usuarios = leerJson<UsuarioSeed[]>('usuarios.json');
  const usuariosConHash = await Promise.all(
    usuarios.map(async (usuario) => ({ ...usuario, password: await bcrypt.hash(usuario.password, 10) }))
  );
  await Usuario.bulkCreate(usuariosConHash, { ignoreDuplicates: true });
  console.log(`Usuarios sembrados: ${usuarios.length}`);

  const clinicas = leerJson('clinicas.json');
  await Clinica.bulkCreate(clinicas as never[], { ignoreDuplicates: true });
  console.log(`Clínicas sembradas: ${(clinicas as unknown[]).length}`);

  const almacenes = leerJson('almacenes.json');
  await Almacen.bulkCreate(almacenes as never[], { ignoreDuplicates: true });
  console.log(`Almacenes sembrados: ${(almacenes as unknown[]).length}`);

  const medicamentos = leerJson('medicamentos.json');
  await Medicamento.bulkCreate(medicamentos as never[], { ignoreDuplicates: true });
  console.log(`Medicamentos sembrados: ${(medicamentos as unknown[]).length}`);

  const inventarios = leerJson('inventarios.json');
  await Inventario.bulkCreate(inventarios as never[], { ignoreDuplicates: true });
  console.log(`Registros de inventario sembrados: ${(inventarios as unknown[]).length}`);

  console.log('Seed finalizado correctamente');
  process.exit(0);
};

ejecutarSeeders().catch((error) => {
  console.error('Error ejecutando los seeders:', error);
  process.exit(1);
});
