import { Router } from 'express';
import { autenticar, autorizar } from '../middlewares/auth.middleware';
import * as medicamentoController from '../controllers/medicamento.controller';

const router = Router();

router.use(autenticar);

/**
 * @swagger
 * tags:
 *   name: Medicamentos
 *   description: Administración del catálogo de medicamentos
 */

/**
 * @swagger
 * /medicamentos:
 *   get:
 *     summary: Lista todos los medicamentos activos
 *     tags: [Medicamentos]
 *     responses:
 *       200:
 *         description: Listado de medicamentos
 */
router.get('/', medicamentoController.listar);

/**
 * @swagger
 * /medicamentos/{id}:
 *   get:
 *     summary: Obtiene un medicamento por id
 *     tags: [Medicamentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Medicamento encontrado
 *       404:
 *         description: Medicamento no encontrado
 */
router.get('/:id', medicamentoController.obtenerPorId);

/**
 * @swagger
 * /medicamentos:
 *   post:
 *     summary: Crea un nuevo medicamento (solo Administrador)
 *     tags: [Medicamentos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, descripcion, unidadMedida]
 *             properties:
 *               nombre: { type: string, example: "Acetaminofén 500mg" }
 *               descripcion: { type: string, example: "Analgésico y antipirético" }
 *               unidadMedida: { type: string, example: "caja" }
 *     responses:
 *       201:
 *         description: Medicamento creado
 */
router.post('/', autorizar('ADMINISTRADOR'), medicamentoController.crear);

/**
 * @swagger
 * /medicamentos/{id}:
 *   put:
 *     summary: Actualiza un medicamento existente (solo Administrador)
 *     tags: [Medicamentos]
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
 *               descripcion: { type: string }
 *               unidadMedida: { type: string }
 *     responses:
 *       200:
 *         description: Medicamento actualizado
 *       404:
 *         description: Medicamento no encontrado
 */
router.put('/:id', autorizar('ADMINISTRADOR'), medicamentoController.actualizar);

/**
 * @swagger
 * /medicamentos/{id}:
 *   delete:
 *     summary: Elimina lógicamente un medicamento (solo Administrador)
 *     tags: [Medicamentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Medicamento eliminado
 *       404:
 *         description: Medicamento no encontrado
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), medicamentoController.eliminar);

export default router;
