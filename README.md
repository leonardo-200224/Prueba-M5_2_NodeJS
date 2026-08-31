# RiwiMediCare Plus - API de Solicitudes de Abastecimiento

API REST para que RiwiMediCare Plus administre clínicas, almacenes, medicamentos y el ciclo de
vida de las solicitudes de abastecimiento de medicamentos, reemplazando el manejo actual por
correos electrónicos y hojas de cálculo.

## Datos de la entrega

- **Nombre del Coder:** Leonardo Ayala
- **Clan:** Ruta Avanzada Node.js - Jornada Noche
- **Repositorio:** https://github.com/leonardo-200224/prueba-m5_2_nodejs

## Tecnologías utilizadas

- Node.js 18+
- Express 4
- TypeScript
- Sequelize (ORM)
- PostgreSQL
- JSON Web Token (JWT) para autenticación
- Multer (carga de archivos para los seeders vía HTTP)
- Swagger (swagger-jsdoc + swagger-ui-express) para documentación
- Jest para pruebas unitarias
- Docker y Docker Compose

## Arquitectura del proyecto

El proyecto está organizado por capas, separando responsabilidades:

```
src/
├── config/        # Conexión a la base de datos, variables de entorno y Swagger
├── interfaces/     # Tipos y contratos de TypeScript compartidos
├── models/         # Modelos de Sequelize y sus asociaciones
├── middlewares/    # Autenticación JWT, autorización por rol, multer, manejo de errores
├── services/       # Lógica de negocio y validaciones (independiente de HTTP)
├── controllers/    # Adaptan las peticiones HTTP hacia los servicios
├── routes/         # Definición de endpoints y documentación Swagger
├── seeders/        # Script CLI para poblar la base de datos desde /seed-data
├── app.ts          # Configuración de la aplicación Express
└── server.ts       # Punto de entrada: conecta la base de datos y levanta el servidor
```

## Instalación

1. Clonar el repositorio y entrar a la carpeta del proyecto.
2. Instalar dependencias:

```bash
npm install
```

3. Crear el archivo `.env` a partir del ejemplo incluido:

```bash
cp .env.example .env
```

### Ejemplo de variables de entorno (`.env`)

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=riwimedicare
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=cambia_este_secreto_por_uno_seguro
JWT_EXPIRES_IN=8h
```

4. Crear la base de datos en PostgreSQL (si no existe):

```bash
createdb riwimedicare
```

## Ejecución del proyecto

```bash
# Modo desarrollo (recarga automática)
npm run dev

# Compilar TypeScript a JavaScript
npm run build

# Ejecutar la versión compilada
npm start
```

Al iniciar, el servidor sincroniza automáticamente los modelos de Sequelize con la base de datos
(crea las tablas si no existen) y expone:

- API: `http://localhost:3000/api`
- Documentación Swagger: `http://localhost:3000/api-docs`

## Cómo ejecutar los seeders (datos de prueba)

Existen **dos formas** de poblar la base de datos con la información de prueba ubicada en `seed-data/`:

### 1. Script de línea de comandos

```bash
npm run seed
```

Este comando lee los archivos `seed-data/usuarios.json`, `clinicas.json`, `almacenes.json`,
`medicamentos.json` e `inventarios.json`, y los inserta en la base de datos.

### 2. Endpoint HTTP con Multer (requiere sesión de Administrador)

```bash
# 1. Inicia sesión como administrador y copia el token recibido
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@riwimedicare.com","password":"Admin123*"}'

# 2. Sube el archivo JSON al tipo de dato que quieras sembrar
curl -X POST http://localhost:3000/api/seed/clinicas \
  -H "Authorization: Bearer <TOKEN>" \
  -F "archivo=@seed-data/clinicas.json"
```

Los valores válidos de `tipo` son: `usuarios`, `clinicas`, `almacenes`, `medicamentos`, `inventarios`.

## Autenticación y roles

- `POST /api/auth/registro`: público, permite elegir el rol (`ADMINISTRADOR` o `GESTOR_SOLICITUDES`).
- `POST /api/auth/login`: público, retorna un JWT que debe enviarse en el header
  `Authorization: Bearer <token>` en el resto de endpoints.
- **Administrador:** CRUD completo de clínicas, almacenes, medicamentos y solicitudes.
- **Gestor de Solicitudes:** puede crear solicitudes y actualizar su estado.
- Ambos roles autenticados pueden consultar solicitudes activas e historial.

## Reglas de negocio implementadas

- No se permiten dos clínicas con el mismo NIT.
- No se permiten cantidades solicitadas menores o iguales a cero.
- Una solicitud solo se crea si la clínica, el medicamento y el almacén existen y están activos,
  y si el almacén tiene inventario suficiente.
- El inventario se descuenta cuando la solicitud pasa a estado `ENTREGADA`.
- Los cambios de estado siguen una máquina de estados controlada:
  - `PENDIENTE` → `APROBADA` | `RECHAZADA` | `CANCELADA`
  - `APROBADA` → `ENTREGADA` | `CANCELADA`
  - `RECHAZADA`, `ENTREGADA`, `CANCELADA` son estados finales.
- Los borrados (clínicas, almacenes, medicamentos, solicitudes) son lógicos: se marcan como
  inactivos (`activo: false`) o se cancelan, nunca se eliminan físicamente de la base de datos.

## Pruebas unitarias

```bash
npm test -- --coverage
```

Se implementaron pruebas unitarias (mockeando los modelos de Sequelize, sin necesidad de una base
de datos real) sobre la lógica crítica de:

- Creación de solicitudes de abastecimiento (validación de cantidad, inventario y existencia de datos).
- Cambio de estado de solicitudes (máquina de estados).
- Registro e inicio de sesión de usuarios.
- Registro de clínicas (validación de NIT duplicado).
- Actualización de inventario por almacén.

## Docker

Para levantar la API junto con PostgreSQL usando Docker Compose:

```bash
docker compose up --build
```

Esto crea:

- Un contenedor para la API (`riwimedicare_api`), construido desde el `Dockerfile`.
- Un contenedor de PostgreSQL (`riwimedicare_postgres`) con un volumen persistente.
- Una red interna que comunica ambos servicios.

## Backup de la base de datos

El archivo [`database/schema.sql`](./database/schema.sql) contiene la estructura de tablas que
Sequelize genera automáticamente (equivalente a un backup de esquema). Para generar un backup
completo con datos desde tu propia instancia de PostgreSQL, ejecuta:

```bash
pg_dump -U postgres -d riwimedicare -f database/backup.sql
```
