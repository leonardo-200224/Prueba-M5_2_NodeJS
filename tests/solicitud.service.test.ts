import * as solicitudService from '../src/services/solicitud.service';
import { Solicitud, Clinica, Medicamento, Almacen, Inventario } from '../src/models';
import { ApiError } from '../src/utils/ApiError';

jest.mock('../src/models', () => ({
  Solicitud: { create: jest.fn(), findByPk: jest.fn(), findAll: jest.fn() },
  Clinica: { findOne: jest.fn() },
  Medicamento: { findOne: jest.fn() },
  Almacen: { findOne: jest.fn() },
  Inventario: { findOne: jest.fn() },
  Usuario: {},
}));

describe('solicitud.service - crearSolicitud', () => {
  const datosBase = {
    clinicaId: 1,
    medicamentoId: 1,
    almacenId: 1,
    cantidadSolicitada: 10,
    usuarioSolicitanteId: 1,
  };

  it('rechaza cantidades solicitadas menores o iguales a cero', async () => {
    await expect(solicitudService.crearSolicitud({ ...datosBase, cantidadSolicitada: 0 })).rejects.toThrow(
      ApiError
    );
    expect(Clinica.findOne).not.toHaveBeenCalled();
  });

  it('rechaza la solicitud cuando el inventario del almacén es insuficiente', async () => {
    (Clinica.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Medicamento.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Almacen.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Inventario.findOne as jest.Mock).mockResolvedValue({ cantidadDisponible: 5 });

    await expect(solicitudService.crearSolicitud(datosBase)).rejects.toThrow(
      'El almacén no tiene inventario suficiente del medicamento solicitado'
    );
  });

  it('crea la solicitud cuando todas las validaciones pasan', async () => {
    (Clinica.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Medicamento.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Almacen.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Inventario.findOne as jest.Mock).mockResolvedValue({ cantidadDisponible: 50 });
    (Solicitud.create as jest.Mock).mockResolvedValue({ id: 1, ...datosBase, estado: 'PENDIENTE' });

    const solicitud = await solicitudService.crearSolicitud(datosBase);

    expect(Solicitud.create).toHaveBeenCalledWith(
      expect.objectContaining({ cantidadSolicitada: 10, observaciones: null })
    );
    expect(solicitud).toEqual(expect.objectContaining({ id: 1, estado: 'PENDIENTE' }));
  });
});

describe('solicitud.service - cambiarEstadoSolicitud', () => {
  it('rechaza una transición de estado no permitida', async () => {
    (Solicitud.findByPk as jest.Mock).mockResolvedValue({ id: 1, estado: 'RECHAZADA' });

    await expect(solicitudService.cambiarEstadoSolicitud(1, 'APROBADA')).rejects.toThrow(
      /No se puede cambiar el estado/
    );
  });
});
