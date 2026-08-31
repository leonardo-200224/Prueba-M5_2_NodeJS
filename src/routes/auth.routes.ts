import { Router } from 'express';
import { registrar, login } from '../controllers/auth.controller';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Registro e inicio de sesión de usuarios
 */

/**
 * @swagger
 * /auth/registro:
 *   post:
 *     summary: Registra un nuevo usuario (sin restricción de autenticación)
 *     tags: [Autenticación]
 *     security: []
 */
router.post('/registro', registrar);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Inicia sesión y retorna un token JWT
 *     tags: [Autenticación]
 *     security: []
 */
router.post('/login', login);

export default router;
