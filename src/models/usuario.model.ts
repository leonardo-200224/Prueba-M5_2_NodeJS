import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import { RolUsuario } from '../interfaces/types';

/** Atributos completos de un Usuario en base de datos */
export interface UsuarioAttributes {
  id: number;
  nombre: string;
  email: string;
  password: string;
  rol: RolUsuario;
  activo: boolean;
}

/** Atributos requeridos al crear un Usuario (id y activo se generan automáticamente) */
export type UsuarioCreationAttributes = Optional<UsuarioAttributes, 'id' | 'activo'>;

export class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
  public id!: number;
  public nombre!: string;
  public email!: string;
  public password!: string;
  public rol!: RolUsuario;
  public activo!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Usuario.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: { type: DataTypes.STRING, allowNull: false },
    rol: {
      type: DataTypes.ENUM('ADMINISTRADOR', 'GESTOR_SOLICITUDES'),
      allowNull: false,
    },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Usuario',
    tableName: 'usuarios',
    timestamps: true,
  }
);
