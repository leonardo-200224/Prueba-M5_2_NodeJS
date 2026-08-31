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
 */
router.get('/', medicamentoController.listar);

/**
 * @swagger
 * /medicamentos/{id}:
 *   get:
 *     summary: Obtiene un medicamento por id
 *     tags: [Medicamentos]
 */
router.get('/:id', medicamentoController.obtenerPorId);

/**
 * @swagger
 * /medicamentos:
 *   post:
 *     summary: Crea un nuevo medicamento (solo Administrador)
 *     tags: [Medicamentos]
 */
router.post('/', autorizar('ADMINISTRADOR'), medicamentoController.crear);

/**
 * @swagger
 * /medicamentos/{id}:
 *   put:
 *     summary: Actualiza un medicamento existente (solo Administrador)
 *     tags: [Medicamentos]
 */
router.put('/:id', autorizar('ADMINISTRADOR'), medicamentoController.actualizar);

/**
 * @swagger
 * /medicamentos/{id}:
 *   delete:
 *     summary: Elimina lógicamente un medicamento (solo Administrador)
 *     tags: [Medicamentos]
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), medicamentoController.eliminar);

export default router;
