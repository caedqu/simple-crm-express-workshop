const { customersToCsv } = require('../utils/customersToCsv');

describe('customersToCsv', () => {
  test('returns only the header for an empty list', () => {
    const csv = customersToCsv([]);

    expect(csv).toBe('id,name,address,salary\n');
  });

  test('serializes customers with columns in the defined order', () => {
    const csv = customersToCsv([
      { id: 1, name: 'Ana Pérez', address: 'Calle 1', salary: 50000 },
      { id: 2, name: 'Juan López', address: 'Calle 2', salary: 60000 },
    ]);

    expect(csv).toBe(
      'id,name,address,salary\n' +
        '1,Ana Pérez,Calle 1,50000\n' +
        '2,Juan López,Calle 2,60000\n'
    );
  });

  test('escapes commas, quotes and newlines in values', () => {
    const csv = customersToCsv([
      {
        id: 1,
        name: 'Ana "Annie" Pérez',
        address: 'Calle 1, Piso 2\nDepto B',
        salary: 50000,
      },
    ]);

    expect(csv).toBe(
      'id,name,address,salary\n' +
        '1,"Ana ""Annie"" Pérez","Calle 1, Piso 2\nDepto B",50000\n'
    );
  });

  test('returns a UTF-8 string', () => {
    const csv = customersToCsv([
      { id: 1, name: 'José Núñez', address: 'Córdoba', salary: 45000 },
    ]);

    expect(typeof csv).toBe('string');
    expect(Buffer.from(csv, 'utf8').toString('utf8')).toBe(csv);
    expect(csv).toContain('José Núñez');
  });
});
