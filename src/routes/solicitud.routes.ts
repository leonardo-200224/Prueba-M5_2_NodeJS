import { Router } from 'express';
import { autenticar, autorizar } from '../middlewares/auth.middleware';
import * as solicitudController from '../controllers/solicitud.controller';

const router = Router();

router.use(autenticar);

/**
 * @swagger
 * tags:
 *   name: Solicitudes
 *   description: Ciclo de vida de las solicitudes de abastecimiento
 */

/**
 * @swagger
 * /solicitudes:
 *   post:
 *     summary: Registra una nueva solicitud de abastecimiento (Administrador o Gestor de Solicitudes)
 *     tags: [Solicitudes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [clinicaId, medicamentoId, almacenId, cantidadSolicitada]
 *             properties:
 *               clinicaId: { type: integer, example: 1 }
 *               medicamentoId: { type: integer, example: 1 }
 *               almacenId: { type: integer, example: 1 }
 *               cantidadSolicitada: { type: integer, example: 20 }
 *               observaciones: { type: string, example: "Entrega urgente" }
 *     responses:
 *       201:
 *         description: Solicitud creada en estado PENDIENTE
 *       400:
 *         description: Datos inválidos o inventario insuficiente
 *       404:
 *         description: Clínica, medicamento o almacén no encontrado
 */
router.post('/', autorizar('ADMINISTRADOR', 'GESTOR_SOLICITUDES'), solicitudController.crear);

/**
 * @swagger
 * /solicitudes/activas:
 *   get:
 *     summary: Lista las solicitudes en estado PENDIENTE o APROBADA (cualquier usuario autenticado)
 *     tags: [Solicitudes]
 *     responses:
 *       200:
 *         description: Listado de solicitudes activas
 */
router.get('/activas', solicitudController.listarActivas);

/**
 * @swagger
 * /solicitudes/historial:
 *   get:
 *     summary: Lista el historial completo de solicitudes (cualquier usuario autenticado)
 *     tags: [Solicitudes]
 *     responses:
 *       200:
 *         description: Historial completo de solicitudes
 */
router.get('/historial', solicitudController.listarHistorialCompleto);

/**
 * @swagger
 * /solicitudes/historial/{clinicaId}:
 *   get:
 *     summary: Lista el historial de solicitudes de una clínica específica
 *     tags: [Solicitudes]
 *     parameters:
 *       - in: path
 *         name: clinicaId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Historial de la clínica
 *       404:
 *         description: Clínica no encontrada
 */
router.get('/historial/:clinicaId', solicitudController.listarHistorialPorClinica);

/**
 * @swagger
 * /solicitudes/{id}:
 *   get:
 *     summary: Obtiene una solicitud por id
 *     tags: [Solicitudes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Solicitud encontrada
 *       404:
 *         description: Solicitud no encontrada
 */
router.get('/:id', solicitudController.obtenerPorId);

/**
 * @swagger
 * /solicitudes/{id}/estado:
 *   patch:
 *     summary: Actualiza el estado de una solicitud (Administrador o Gestor de Solicitudes)
 *     tags: [Solicitudes]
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
 *             required: [estado]
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [PENDIENTE, APROBADA, RECHAZADA, ENTREGADA, CANCELADA]
 *                 example: APROBADA
 *     responses:
 *       200:
 *         description: Estado actualizado
 *       400:
 *         description: Transición de estado no permitida
 *       404:
 *         description: Solicitud no encontrada
 */
router.patch(
  '/:id/estado',
  autorizar('ADMINISTRADOR', 'GESTOR_SOLICITUDES'),
  solicitudController.cambiarEstado
);

/**
 * @swagger
 * /solicitudes/{id}:
 *   delete:
 *     summary: Cancela (elimina lógicamente) una solicitud (solo Administrador)
 *     tags: [Solicitudes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Solicitud cancelada
 *       400:
 *         description: La solicitud ya está en un estado final
 *       404:
 *         description: Solicitud no encontrada
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), solicitudController.eliminar);

export default router;
