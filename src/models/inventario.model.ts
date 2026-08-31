import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

/**
 * Inventario representa la cantidad disponible de un Medicamento en un Almacén específico.
 * Es la tabla intermedia entre Almacen y Medicamento.
 */
export interface InventarioAttributes {
  id: number;
  almacenId: number;
  medicamentoId: number;
  cantidadDisponible: number;
}

export type InventarioCreationAttributes = Optional<InventarioAttributes, 'id'>;

export class Inventario
  extends Model<InventarioAttributes, InventarioCreationAttributes>
  implements InventarioAttributes
{
  public id!: number;
  public almacenId!: number;
  public medicamentoId!: number;
  public cantidadDisponible!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Inventario.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    almacenId: { type: DataTypes.INTEGER, allowNull: false },
    medicamentoId: { type: DataTypes.INTEGER, allowNull: false },
    cantidadDisponible: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  },
  {
    sequelize,
    modelName: 'Inventario',
    tableName: 'inventarios',
    timestamps: true,
    indexes: [{ unique: true, fields: ['almacenId', 'medicamentoId'] }],
  }
);
