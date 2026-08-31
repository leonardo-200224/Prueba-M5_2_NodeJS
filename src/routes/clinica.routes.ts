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
 */
router.get('/', clinicaController.listar);

/**
 * @swagger
 * /clinicas/{id}:
 *   get:
 *     summary: Obtiene una clínica por id
 *     tags: [Clínicas]
 */
router.get('/:id', clinicaController.obtenerPorId);

/**
 * @swagger
 * /clinicas:
 *   post:
 *     summary: Crea una nueva clínica (solo Administrador)
 *     tags: [Clínicas]
 */
router.post('/', autorizar('ADMINISTRADOR'), clinicaController.crear);

/**
 * @swagger
 * /clinicas/{id}:
 *   put:
 *     summary: Actualiza una clínica existente (solo Administrador)
 *     tags: [Clínicas]
 */
router.put('/:id', autorizar('ADMINISTRADOR'), clinicaController.actualizar);

/**
 * @swagger
 * /clinicas/{id}:
 *   delete:
 *     summary: Elimina lógicamente una clínica (solo Administrador)
 *     tags: [Clínicas]
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), clinicaController.eliminar);

export default router;
