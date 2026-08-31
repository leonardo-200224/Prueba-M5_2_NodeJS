import * as almacenService from '../src/services/almacen.service';
import { Almacen, Inventario, Medicamento } from '../src/models';
import { ApiError } from '../src/utils/ApiError';

jest.mock('../src/models', () => ({
  Almacen: { findOne: jest.fn(), create: jest.fn() },
  Medicamento: { findOne: jest.fn() },
  Inventario: { findOrCreate: jest.fn() },
}));

describe('almacen.service - establecerInventario', () => {
  it('rechaza cantidades negativas', async () => {
    (Almacen.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Medicamento.findOne as jest.Mock).mockResolvedValue({ id: 1 });

    await expect(almacenService.establecerInventario(1, 1, -5)).rejects.toThrow(ApiError);
  });

  it('rechaza cuando el medicamento no existe', async () => {
    (Almacen.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Medicamento.findOne as jest.Mock).mockResolvedValue(null);

    await expect(almacenService.establecerInventario(1, 99, 10)).rejects.toMatchObject({ statusCode: 404 });
  });

  it('crea el registro de inventario cuando los datos son válidos', async () => {
    (Almacen.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    (Medicamento.findOne as jest.Mock).mockResolvedValue({ id: 1 });
    const inventarioMock = { cantidadDisponible: 100, update: jest.fn() };
    (Inventario.findOrCreate as jest.Mock).mockResolvedValue([inventarioMock, true]);

    const resultado = await almacenService.establecerInventario(1, 1, 100);

    expect(resultado).toBe(inventarioMock);
    expect(inventarioMock.update).not.toHaveBeenCalled();
  });
});
