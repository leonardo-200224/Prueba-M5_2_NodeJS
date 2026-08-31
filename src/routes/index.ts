import { Router } from 'express';
import authRoutes from './auth.routes';
import clinicaRoutes from './clinica.routes';
import almacenRoutes from './almacen.routes';
import medicamentoRoutes from './medicamento.routes';
import solicitudRoutes from './solicitud.routes';
import seederRoutes from './seeder.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/clinicas', clinicaRoutes);
router.use('/almacenes', almacenRoutes);
router.use('/medicamentos', medicamentoRoutes);
router.use('/solicitudes', solicitudRoutes);
router.use('/seed', seederRoutes);

export default router;
