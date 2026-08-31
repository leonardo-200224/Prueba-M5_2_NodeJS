import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

/** Atributos completos de un Almacén en base de datos */
export interface AlmacenAttributes {
  id: number;
  nombre: string;
  ubicacion: string;
  activo: boolean;
}

export type AlmacenCreationAttributes = Optional<AlmacenAttributes, 'id' | 'activo'>;

export class Almacen extends Model<AlmacenAttributes, AlmacenCreationAttributes> implements AlmacenAttributes {
  public id!: number;
  public nombre!: string;
  public ubicacion!: string;
  public activo!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Almacen.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    ubicacion: { type: DataTypes.STRING, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Almacen',
    tableName: 'almacenes',
    timestamps: true,
  }
);
