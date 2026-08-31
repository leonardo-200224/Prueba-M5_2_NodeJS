import * as authService from '../src/services/auth.service';
import { Usuario } from '../src/models';
import { ApiError } from '../src/utils/ApiError';
import bcrypt from 'bcryptjs';

jest.mock('../src/models', () => ({
  Usuario: { findOne: jest.fn(), create: jest.fn() },
}));

describe('auth.service - registrarUsuario', () => {
  it('rechaza un rol que no existe', async () => {
    await expect(
      authService.registrarUsuario({
        nombre: 'Leonardo',
        email: 'leonardo@riwimedicare.com',
        password: '12345678',
        // @ts-expect-error se prueba intencionalmente un rol inválido
        rol: 'SUPERVISOR',
      })
    ).rejects.toThrow(ApiError);
  });

  it('rechaza el registro cuando el email ya está en uso', async () => {
    (Usuario.findOne as jest.Mock).mockResolvedValue({ id: 1 });

    await expect(
      authService.registrarUsuario({
        nombre: 'Leonardo',
        email: 'leonardo@riwimedicare.com',
        password: '12345678',
        rol: 'ADMINISTRADOR',
      })
    ).rejects.toThrow('Ya existe un usuario registrado con ese email');
  });
});

describe('auth.service - iniciarSesion', () => {
  it('rechaza credenciales cuando el usuario no existe', async () => {
    (Usuario.findOne as jest.Mock).mockResolvedValue(null);

    await expect(
      authService.iniciarSesion({ email: 'no-existe@riwimedicare.com', password: '12345678' })
    ).rejects.toMatchObject({ statusCode: 401 });
  });

  it('rechaza credenciales cuando el password no coincide', async () => {
    const passwordHasheado = await bcrypt.hash('claveCorrecta', 10);
    (Usuario.findOne as jest.Mock).mockResolvedValue({
      id: 1,
      email: 'leonardo@riwimedicare.com',
      password: passwordHasheado,
      rol: 'ADMINISTRADOR',
    });

    await expect(
      authService.iniciarSesion({ email: 'leonardo@riwimedicare.com', password: 'claveIncorrecta' })
    ).rejects.toMatchObject({ statusCode: 401 });
  });
});
