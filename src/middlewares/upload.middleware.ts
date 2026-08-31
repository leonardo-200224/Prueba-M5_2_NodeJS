import multer from 'multer';

/**
 * Configuración de multer para recibir archivos JSON de siembra (seeders) en memoria,
 * sin escribirlos a disco, ya que su contenido se procesa e inserta directamente en la base de datos.
 */
const storage = multer.memoryStorage();

const filtroArchivoJson = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
): void => {
  const esJson = file.mimetype === 'application/json' || file.originalname.endsWith('.json');
  if (!esJson) {
    cb(new Error('Solo se permiten archivos con formato JSON'));
    return;
  }
  cb(null, true);
};

export const uploadJson = multer({
  storage,
  fileFilter: filtroArchivoJson,
  limits: { fileSize: 5 * 1024 * 1024 },
});
