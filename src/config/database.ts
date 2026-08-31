import { Sequelize } from 'sequelize';
import { env } from './env';

/** Instancia única de Sequelize conectada a PostgreSQL, usada por todos los modelos */
export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: 'postgres',
  logging: false,
});
