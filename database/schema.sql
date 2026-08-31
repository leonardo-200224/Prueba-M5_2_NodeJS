-- Esquema de base de datos de RiwiMediCare Plus
-- Este script recrea la estructura de tablas que Sequelize genera automáticamente
-- al ejecutar `npm run dev` o `npm start` (sequelize.sync()).
-- Sirve como referencia/backup de la estructura para restaurar la base de datos manualmente.

CREATE TYPE rol_usuario AS ENUM ('ADMINISTRADOR', 'GESTOR_SOLICITUDES');
CREATE TYPE estado_solicitud AS ENUM ('PENDIENTE', 'APROBADA', 'RECHAZADA', 'ENTREGADA', 'CANCELADA');

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol rol_usuario NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE clinicas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    nit VARCHAR(50) NOT NULL UNIQUE,
    direccion VARCHAR(255) NOT NULL,
    telefono VARCHAR(50) NOT NULL,
    responsable VARCHAR(255) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE almacenes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    ubicacion VARCHAR(255) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE medicamentos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion VARCHAR(255) NOT NULL,
    "unidadMedida" VARCHAR(50) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE inventarios (
    id SERIAL PRIMARY KEY,
    "almacenId" INTEGER NOT NULL REFERENCES almacenes(id),
    "medicamentoId" INTEGER NOT NULL REFERENCES medicamentos(id),
    "cantidadDisponible" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE ("almacenId", "medicamentoId")
);

CREATE TABLE solicitudes (
    id SERIAL PRIMARY KEY,
    "clinicaId" INTEGER NOT NULL REFERENCES clinicas(id),
    "medicamentoId" INTEGER NOT NULL REFERENCES medicamentos(id),
    "almacenId" INTEGER NOT NULL REFERENCES almacenes(id),
    "usuarioSolicitanteId" INTEGER NOT NULL REFERENCES usuarios(id),
    "cantidadSolicitada" INTEGER NOT NULL,
    estado estado_solicitud NOT NULL DEFAULT 'PENDIENTE',
    observaciones VARCHAR(255),
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);
