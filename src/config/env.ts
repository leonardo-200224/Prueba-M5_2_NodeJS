import dotenv from 'dotenv';

dotenv.config();

/** Variables de entorno centralizadas con valores por defecto para desarrollo */
export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    name: process.env.DB_NAME || 'riwimedicare',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'cambia_este_secreto_por_uno_seguro',
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  },
};
