/** Configuración de Jest para pruebas unitarias con soporte de TypeScript */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  collectCoverage: true,
  collectCoverageFrom: ['src/services/**/*.ts'],
  coverageDirectory: 'coverage',
  clearMocks: true,
};
