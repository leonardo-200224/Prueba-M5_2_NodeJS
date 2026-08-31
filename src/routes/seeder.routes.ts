import { Router } from 'express';
import { autenticar, autorizar } from '../middlewares/auth.middleware';
import { uploadJson } from '../middlewares/upload.middleware';
import { cargarSeed } from '../controllers/seeder.controller';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Seeders
 *   description: Carga masiva de datos de prueba mediante archivos JSON (usa multer)
 */

/**
 * @swagger
 * /seed/{tipo}:
 *   post:
 *     summary: Carga un archivo JSON con datos de prueba para poblar la base de datos (solo Administrador)
 *     description: >
 *       El parámetro `tipo` indica la tabla a poblar y acepta uno de estos valores:
 *       usuarios, clinicas, almacenes, medicamentos, inventarios.
 *     tags: [Seeders]
 *     parameters:
 *       - in: path
 *         name: tipo
 *         required: true
 *         schema:
 *           type: string
 *           enum: [usuarios, clinicas, almacenes, medicamentos, inventarios]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [archivo]
 *             properties:
 *               archivo:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Registros insertados correctamente
 *       400:
 *         description: Archivo inválido o tipo de siembra inválido
 */
router.post('/:tipo', autenticar, autorizar('ADMINISTRADOR'), uploadJson.single('archivo'), cargarSeed);

export default router;
