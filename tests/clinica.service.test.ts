import * as clinicaService from '../src/services/clinica.service';
import { Clinica } from '../src/models';
import { ApiError } from '../src/utils/ApiError';

jest.mock('../src/models', () => ({
  Clinica: { findOne: jest.fn(), create: jest.fn(), findAll: jest.fn() },
}));

describe('clinica.service - crearClinica', () => {
  const datosClinica = {
    nombre: 'Clínica del Norte',
    nit: '900111222-1',
    direccion: 'Calle 100 # 15-20',
    telefono: '3001234567',
    responsable: 'María López',
  };

  it('rechaza el registro cuando el NIT ya existe', async () => {
    (Clinica.findOne as jest.Mock).mockResolvedValue({ id: 1, nit: datosClinica.nit });

    await expect(clinicaService.crearClinica(datosClinica)).rejects.toThrow(ApiError);
    expect(Clinica.create).not.toHaveBeenCalled();
  });

  it('crea la clínica cuando el NIT no está registrado', async () => {
    (Clinica.findOne as jest.Mock).mockResolvedValue(null);
    (Clinica.create as jest.Mock).mockResolvedValue({ id: 1, ...datosClinica, activo: true });

    const clinica = await clinicaService.crearClinica(datosClinica);

    expect(Clinica.create).toHaveBeenCalledWith(datosClinica);
    expect(clinica).toEqual(expect.objectContaining({ nit: datosClinica.nit }));
  });
});

describe('clinica.service - obtenerClinicaPorId', () => {
  it('lanza un error 404 cuando la clínica no existe', async () => {
    (Clinica.findOne as jest.Mock).mockResolvedValue(null);

    await expect(clinicaService.obtenerClinicaPorId(99)).rejects.toMatchObject({ statusCode: 404 });
  });
});
