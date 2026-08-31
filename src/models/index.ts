import { sequelize } from '../config/database';
import { Usuario } from './usuario.model';
import { Clinica } from './clinica.model';
import { Almacen } from './almacen.model';
import { Medicamento } from './medicamento.model';
import { Inventario } from './inventario.model';
import { Solicitud } from './solicitud.model';

/** Relación: un Almacén tiene muchos registros de Inventario, uno por cada medicamento que maneja */
Almacen.hasMany(Inventario, { foreignKey: 'almacenId', as: 'inventarios' });
Inventario.belongsTo(Almacen, { foreignKey: 'almacenId', as: 'almacen' });

/** Relación: un Medicamento puede estar disponible en varios almacenes */
Medicamento.hasMany(Inventario, { foreignKey: 'medicamentoId', as: 'inventarios' });
Inventario.belongsTo(Medicamento, { foreignKey: 'medicamentoId', as: 'medicamento' });

/** Relaciones de la Solicitud con Clínica, Medicamento, Almacén y Usuario solicitante */
Clinica.hasMany(Solicitud, { foreignKey: 'clinicaId', as: 'solicitudes' });
Solicitud.belongsTo(Clinica, { foreignKey: 'clinicaId', as: 'clinica' });

Medicamento.hasMany(Solicitud, { foreignKey: 'medicamentoId', as: 'solicitudes' });
Solicitud.belongsTo(Medicamento, { foreignKey: 'medicamentoId', as: 'medicamento' });

Almacen.hasMany(Solicitud, { foreignKey: 'almacenId', as: 'solicitudes' });
Solicitud.belongsTo(Almacen, { foreignKey: 'almacenId', as: 'almacen' });

Usuario.hasMany(Solicitud, { foreignKey: 'usuarioSolicitanteId', as: 'solicitudes' });
Solicitud.belongsTo(Usuario, { foreignKey: 'usuarioSolicitanteId', as: 'usuarioSolicitante' });

export { sequelize, Usuario, Clinica, Almacen, Medicamento, Inventario, Solicitud };
