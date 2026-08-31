import { Router } from 'express';
import { autenticar, autorizar } from '../middlewares/auth.middleware';
import * as clinicaController from '../controllers/clinica.controller';

const router = Router();

router.use(autenticar);

/**
 * @swagger
 * tags:
 *   name: Clínicas
 *   description: Administración de clínicas y sus responsables
 */

/**
 * @swagger
 * /clinicas:
 *   get:
 *     summary: Lista todas las clínicas activas
 *     tags: [Clínicas]
 *     responses:
 *       200:
 *         description: Listado de clínicas
 *       401:
 *         description: No autenticado
 */
router.get('/', clinicaController.listar);

/**
 * @swagger
 * /clinicas/{id}:
 *   get:
 *     summary: Obtiene una clínica por id
 *     tags: [Clínicas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Clínica encontrada
 *       404:
 *         description: Clínica no encontrada
 */
router.get('/:id', clinicaController.obtenerPorId);

/**
 * @swagger
 * /clinicas:
 *   post:
 *     summary: Crea una nueva clínica (solo Administrador)
 *     tags: [Clínicas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, nit, direccion, telefono, responsable]
 *             properties:
 *               nombre: { type: string, example: Clínica del Norte }
 *               nit: { type: string, example: "900123456-7" }
 *               direccion: { type: string, example: "Calle 10 # 20-30" }
 *               telefono: { type: string, example: "3001234567" }
 *               responsable: { type: string, example: "María López" }
 *     responses:
 *       201:
 *         description: Clínica creada
 *       409:
 *         description: NIT duplicado
 */
router.post('/', autorizar('ADMINISTRADOR'), clinicaController.crear);

/**
 * @swagger
 * /clinicas/{id}:
 *   put:
 *     summary: Actualiza una clínica existente (solo Administrador)
 *     tags: [Clínicas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre: { type: string }
 *               nit: { type: string }
 *               direccion: { type: string }
 *               telefono: { type: string }
 *               responsable: { type: string }
 *     responses:
 *       200:
 *         description: Clínica actualizada
 *       404:
 *         description: Clínica no encontrada
 */
router.put('/:id', autorizar('ADMINISTRADOR'), clinicaController.actualizar);

/**
 * @swagger
 * /clinicas/{id}:
 *   delete:
 *     summary: Elimina lógicamente una clínica (solo Administrador)
 *     tags: [Clínicas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Clínica eliminada
 *       404:
 *         description: Clínica no encontrada
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), clinicaController.eliminar);

export default router;
