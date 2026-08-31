import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import { EstadoSolicitud } from '../interfaces/types';

/** Atributos completos de una Solicitud de abastecimiento en base de datos */
export interface SolicitudAttributes {
  id: number;
  clinicaId: number;
  medicamentoId: number;
  almacenId: number;
  usuarioSolicitanteId: number;
  cantidadSolicitada: number;
  estado: EstadoSolicitud;
  observaciones: string | null;
}

export type SolicitudCreationAttributes = Optional<SolicitudAttributes, 'id' | 'estado' | 'observaciones'>;

export class Solicitud
  extends Model<SolicitudAttributes, SolicitudCreationAttributes>
  implements SolicitudAttributes
{
  public id!: number;
  public clinicaId!: number;
  public medicamentoId!: number;
  public almacenId!: number;
  public usuarioSolicitanteId!: number;
  public cantidadSolicitada!: number;
  public estado!: EstadoSolicitud;
  public observaciones!: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Solicitud.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    clinicaId: { type: DataTypes.INTEGER, allowNull: false },
    medicamentoId: { type: DataTypes.INTEGER, allowNull: false },
    almacenId: { type: DataTypes.INTEGER, allowNull: false },
    usuarioSolicitanteId: { type: DataTypes.INTEGER, allowNull: false },
    cantidadSolicitada: { type: DataTypes.INTEGER, allowNull: false },
    estado: {
      type: DataTypes.ENUM('PENDIENTE', 'APROBADA', 'RECHAZADA', 'ENTREGADA', 'CANCELADA'),
      allowNull: false,
      defaultValue: 'PENDIENTE',
    },
    observaciones: { type: DataTypes.STRING, allowNull: true },
  },
  {
    sequelize,
    modelName: 'Solicitud',
    tableName: 'solicitudes',
    timestamps: true,
  }
);
