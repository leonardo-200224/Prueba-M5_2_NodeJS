import { Router } from 'express';
import { autenticar, autorizar } from '../middlewares/auth.middleware';
import * as almacenController from '../controllers/almacen.controller';

const router = Router();

router.use(autenticar);

/**
 * @swagger
 * tags:
 *   name: Almacenes
 *   description: Administración de almacenes e inventario de medicamentos
 */

/**
 * @swagger
 * /almacenes:
 *   get:
 *     summary: Lista todos los almacenes activos con su inventario
 *     tags: [Almacenes]
 *     responses:
 *       200:
 *         description: Listado de almacenes
 */
router.get('/', almacenController.listar);

/**
 * @swagger
 * /almacenes/{id}:
 *   get:
 *     summary: Obtiene un almacén por id
 *     tags: [Almacenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Almacén encontrado
 *       404:
 *         description: Almacén no encontrado
 */
router.get('/:id', almacenController.obtenerPorId);

/**
 * @swagger
 * /almacenes:
 *   post:
 *     summary: Crea un nuevo almacén (solo Administrador)
 *     tags: [Almacenes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, ubicacion]
 *             properties:
 *               nombre: { type: string, example: "Almacén Central" }
 *               ubicacion: { type: string, example: "Bogotá" }
 *     responses:
 *       201:
 *         description: Almacén creado
 */
router.post('/', autorizar('ADMINISTRADOR'), almacenController.crear);

/**
 * @swagger
 * /almacenes/{id}:
 *   put:
 *     summary: Actualiza un almacén existente (solo Administrador)
 *     tags: [Almacenes]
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
 *               ubicacion: { type: string }
 *     responses:
 *       200:
 *         description: Almacén actualizado
 *       404:
 *         description: Almacén no encontrado
 */
router.put('/:id', autorizar('ADMINISTRADOR'), almacenController.actualizar);

/**
 * @swagger
 * /almacenes/{id}:
 *   delete:
 *     summary: Elimina lógicamente un almacén (solo Administrador)
 *     tags: [Almacenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Almacén eliminado
 *       404:
 *         description: Almacén no encontrado
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), almacenController.eliminar);

/**
 * @swagger
 * /almacenes/{id}/inventario:
 *   put:
 *     summary: Crea o actualiza la cantidad disponible de un medicamento en el almacén (solo Administrador)
 *     tags: [Almacenes]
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
 *             required: [medicamentoId, cantidadDisponible]
 *             properties:
 *               medicamentoId: { type: integer, example: 1 }
 *               cantidadDisponible: { type: integer, example: 500 }
 *     responses:
 *       200:
 *         description: Inventario actualizado
 *       404:
 *         description: Almacén o medicamento no encontrado
 */
router.put('/:id/inventario', autorizar('ADMINISTRADOR'), almacenController.actualizarInventario);

export default router;
