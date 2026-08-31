import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

/** Atributos completos de una Clínica en base de datos */
export interface ClinicaAttributes {
  id: number;
  nombre: string;
  nit: string;
  direccion: string;
  telefono: string;
  responsable: string;
  activo: boolean;
}

export type ClinicaCreationAttributes = Optional<ClinicaAttributes, 'id' | 'activo'>;

export class Clinica extends Model<ClinicaAttributes, ClinicaCreationAttributes> implements ClinicaAttributes {
  public id!: number;
  public nombre!: string;
  public nit!: string;
  public direccion!: string;
  public telefono!: string;
  public responsable!: string;
  public activo!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Clinica.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    nit: { type: DataTypes.STRING, allowNull: false, unique: true },
    direccion: { type: DataTypes.STRING, allowNull: false },
    telefono: { type: DataTypes.STRING, allowNull: false },
    responsable: { type: DataTypes.STRING, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Clinica',
    tableName: 'clinicas',
    timestamps: true,
  }
);
