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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, email, password, rol]
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Leonardo Ayala
 *               email:
 *                 type: string
 *                 example: leonardo@riwimedicare.com
 *               password:
 *                 type: string
 *                 example: claveSegura123
 *               rol:
 *                 type: string
 *                 enum: [ADMINISTRADOR, GESTOR_SOLICITUDES]
 *                 example: GESTOR_SOLICITUDES
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: El email ya está registrado
 */
router.post('/registro', registrar);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Inicia sesión y retorna un token JWT
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: leonardo@riwimedicare.com
 *               password:
 *                 type: string
 *                 example: claveSegura123
 *     responses:
 *       200:
 *         description: Login exitoso, retorna el token JWT
 *       401:
 *         description: Credenciales inválidas
 */
router.post('/login', login);

export default router;
