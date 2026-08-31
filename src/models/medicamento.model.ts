import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

/** Atributos completos de un Medicamento en base de datos */
export interface MedicamentoAttributes {
  id: number;
  nombre: string;
  descripcion: string;
  unidadMedida: string;
  activo: boolean;
}

export type MedicamentoCreationAttributes = Optional<MedicamentoAttributes, 'id' | 'activo'>;

export class Medicamento
  extends Model<MedicamentoAttributes, MedicamentoCreationAttributes>
  implements MedicamentoAttributes
{
  public id!: number;
  public nombre!: string;
  public descripcion!: string;
  public unidadMedida!: string;
  public activo!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Medicamento.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    descripcion: { type: DataTypes.STRING, allowNull: false },
    unidadMedida: { type: DataTypes.STRING, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Medicamento',
    tableName: 'medicamentos',
    timestamps: true,
  }
);
