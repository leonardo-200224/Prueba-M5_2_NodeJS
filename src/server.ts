import { crearApp } from './app';
import { sequelize } from './models';
import { env } from './config/env';

const iniciarServidor = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a PostgreSQL establecida correctamente');

    await sequelize.sync();
    console.log('Modelos sincronizados con la base de datos');

    const app = crearApp();
    app.listen(env.port, () => {
      console.log(`Servidor escuchando en http://localhost:${env.port}`);
      console.log(`Documentación Swagger disponible en http://localhost:${env.port}/api-docs`);
    });
  } catch (error) {
    console.error('No fue posible iniciar el servidor:', error);
    process.exit(1);
  }
};

iniciarServidor();
