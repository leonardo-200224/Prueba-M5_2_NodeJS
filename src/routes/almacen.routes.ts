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
 */
router.get('/', almacenController.listar);

/**
 * @swagger
 * /almacenes/{id}:
 *   get:
 *     summary: Obtiene un almacén por id
 *     tags: [Almacenes]
 */
router.get('/:id', almacenController.obtenerPorId);

/**
 * @swagger
 * /almacenes:
 *   post:
 *     summary: Crea un nuevo almacén (solo Administrador)
 *     tags: [Almacenes]
 */
router.post('/', autorizar('ADMINISTRADOR'), almacenController.crear);

/**
 * @swagger
 * /almacenes/{id}:
 *   put:
 *     summary: Actualiza un almacén existente (solo Administrador)
 *     tags: [Almacenes]
 */
router.put('/:id', autorizar('ADMINISTRADOR'), almacenController.actualizar);

/**
 * @swagger
 * /almacenes/{id}:
 *   delete:
 *     summary: Elimina lógicamente un almacén (solo Administrador)
 *     tags: [Almacenes]
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), almacenController.eliminar);

/**
 * @swagger
 * /almacenes/{id}/inventario:
 *   put:
 *     summary: Crea o actualiza la cantidad disponible de un medicamento en el almacén (solo Administrador)
 *     tags: [Almacenes]
 */
router.put('/:id/inventario', autorizar('ADMINISTRADOR'), almacenController.actualizarInventario);

export default router;
