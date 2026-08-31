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
 */
router.post('/', autorizar('ADMINISTRADOR', 'GESTOR_SOLICITUDES'), solicitudController.crear);

/**
 * @swagger
 * /solicitudes/activas:
 *   get:
 *     summary: Lista las solicitudes en estado PENDIENTE o APROBADA (cualquier usuario autenticado)
 *     tags: [Solicitudes]
 */
router.get('/activas', solicitudController.listarActivas);

/**
 * @swagger
 * /solicitudes/historial:
 *   get:
 *     summary: Lista el historial completo de solicitudes (cualquier usuario autenticado)
 *     tags: [Solicitudes]
 */
router.get('/historial', solicitudController.listarHistorialCompleto);

/**
 * @swagger
 * /solicitudes/historial/{clinicaId}:
 *   get:
 *     summary: Lista el historial de solicitudes de una clínica específica
 *     tags: [Solicitudes]
 */
router.get('/historial/:clinicaId', solicitudController.listarHistorialPorClinica);

/**
 * @swagger
 * /solicitudes/{id}:
 *   get:
 *     summary: Obtiene una solicitud por id
 *     tags: [Solicitudes]
 */
router.get('/:id', solicitudController.obtenerPorId);

/**
 * @swagger
 * /solicitudes/{id}/estado:
 *   patch:
 *     summary: Actualiza el estado de una solicitud (Administrador o Gestor de Solicitudes)
 *     tags: [Solicitudes]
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
 */
router.delete('/:id', autorizar('ADMINISTRADOR'), solicitudController.eliminar);

export default router;
