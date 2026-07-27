const request = require('supertest');
const { resetDatabase, insertCustomer, db } = require('./setup');
const app = require('../server');

const validCustomer = {
  name: 'Ana Pérez',
  address: 'Calle 1, Buenos Aires',
  salary: 50000,
};

beforeEach(() => {
  resetDatabase();
});

afterAll(() => {
  db.close();
});

describe('customers API', () => {
  describe('GET /customers', () => {
    test('returns an empty list when there are no customers', async () => {
      const res = await request(app).get('/customers');

      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    test('returns all customers when data exists', async () => {
      insertCustomer(validCustomer);
      insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });

      const res = await request(app).get('/customers');

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0]).toMatchObject(validCustomer);
      expect(res.body[1]).toMatchObject({ name: 'Juan López', salary: 60000 });
    });

    test('filters customers by name (partial match)', async () => {
      insertCustomer(validCustomer);
      insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });

      const res = await request(app).get('/customers').query({ name: 'Ana' });

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0]).toMatchObject({ name: 'Ana Pérez' });
    });

    test('filters customers by salary range', async () => {
      insertCustomer(validCustomer);
      insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });
      insertCustomer({ name: 'María Gómez', address: 'Calle 3', salary: 80000 });

      const res = await request(app)
        .get('/customers')
        .query({ minSalary: 55000, maxSalary: 70000 });

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0]).toMatchObject({ name: 'Juan López', salary: 60000 });
    });

    test('filters customers by name and salary range together', async () => {
      insertCustomer(validCustomer);
      insertCustomer({ name: 'Ana López', address: 'Calle 2', salary: 60000 });
      insertCustomer({ name: 'Ana Alta', address: 'Calle 3', salary: 90000 });

      const res = await request(app)
        .get('/customers')
        .query({ name: 'Ana', minSalary: 55000, maxSalary: 70000 });

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0]).toMatchObject({ name: 'Ana López', salary: 60000 });
    });

    test('ignores salary filter when only one bound is provided', async () => {
      insertCustomer(validCustomer);
      insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });

      const res = await request(app).get('/customers').query({ minSalary: 55000 });

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
    });
  });

  describe('GET /customers/export', () => {
    function expectedFilename() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      return `customers-${year}-${month}-${day}.csv`;
    }

    test('exports all customers without filters', async () => {
      const a = insertCustomer(validCustomer);
      const b = insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });

      const res = await request(app).get('/customers/export');

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/text\/csv/);
      expect(res.headers['content-disposition']).toBe(
        `attachment; filename="${expectedFilename()}"`
      );
      expect(res.text).toBe(
        'id,name,address,salary\n' +
          `${a.id},Ana Pérez,"Calle 1, Buenos Aires",50000\n` +
          `${b.id},Juan López,Calle 2,60000\n`
      );
    });

    test('exports customers filtered by name', async () => {
      const a = insertCustomer(validCustomer);
      insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });

      const res = await request(app).get('/customers/export').query({ name: 'Ana' });

      expect(res.status).toBe(200);
      expect(res.text).toBe(
        'id,name,address,salary\n' +
          `${a.id},Ana Pérez,"Calle 1, Buenos Aires",50000\n`
      );
    });

    test('exports customers filtered by salary range', async () => {
      insertCustomer(validCustomer);
      const mid = insertCustomer({ name: 'Juan López', address: 'Calle 2', salary: 60000 });
      insertCustomer({ name: 'María Gómez', address: 'Calle 3', salary: 80000 });

      const res = await request(app)
        .get('/customers/export')
        .query({ minSalary: 55000, maxSalary: 70000 });

      expect(res.status).toBe(200);
      expect(res.text).toBe(
        'id,name,address,salary\n' + `${mid.id},Juan López,Calle 2,60000\n`
      );
    });

    test('exports header only when no customers match', async () => {
      insertCustomer(validCustomer);

      const res = await request(app)
        .get('/customers/export')
        .query({ name: 'NoExiste' });

      expect(res.status).toBe(200);
      expect(res.text).toBe('id,name,address,salary\n');
    });

    test('escapes special characters in exported values', async () => {
      const created = insertCustomer({
        name: 'Ana "Annie" Pérez',
        address: 'Calle 1, Piso 2\nDepto B',
        salary: 50000,
      });

      const res = await request(app).get('/customers/export');

      expect(res.status).toBe(200);
      expect(res.text).toBe(
        'id,name,address,salary\n' +
          `${created.id},"Ana ""Annie"" Pérez","Calle 1, Piso 2\nDepto B",50000\n`
      );
    });

    test('does not treat export as a customer id', async () => {
      const res = await request(app).get('/customers/export');

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/text\/csv/);
      expect(res.body).not.toEqual(expect.objectContaining({ message: 'Customer not found' }));
    });

    test('does not mutate existing customers', async () => {
      const created = insertCustomer(validCustomer);

      await request(app).get('/customers/export');

      const check = await request(app).get(`/customers/${created.id}`);
      expect(check.status).toBe(200);
      expect(check.body).toMatchObject({ id: created.id, ...validCustomer });
    });
  });

  describe('POST /customers', () => {
    test('creates a customer and returns 201', async () => {
      const res = await request(app).post('/customers').send(validCustomer);

      expect(res.status).toBe(201);
      expect(res.body).toMatchObject(validCustomer);
      expect(res.body.id).toBeDefined();
    });

    test('rejects missing fields with 400', async () => {
      const res = await request(app).post('/customers').send({ name: 'Solo nombre' });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/required/i);
    });
  });

  describe('GET /customers/:id', () => {
    test('returns a customer by id', async () => {
      const created = insertCustomer(validCustomer);

      const res = await request(app).get(`/customers/${created.id}`);

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ id: created.id, ...validCustomer });
    });

    test('returns 404 for a non-existent customer', async () => {
      const res = await request(app).get('/customers/9999');

      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Customer not found');
    });
  });

  describe('PUT /customers/:id', () => {
    test('updates an existing customer', async () => {
      const created = insertCustomer(validCustomer);
      const updated = {
        name: 'Ana Actualizada',
        address: 'Nueva dirección',
        salary: 75000,
      };

      const res = await request(app).put(`/customers/${created.id}`).send(updated);

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ id: created.id, ...updated });
    });

    test('returns 404 when updating a non-existent customer', async () => {
      const res = await request(app).put('/customers/9999').send(validCustomer);

      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Customer not found');
    });
  });

  describe('DELETE /customers/:id', () => {
    test('deletes an existing customer', async () => {
      const created = insertCustomer(validCustomer);

      const res = await request(app).delete(`/customers/${created.id}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Customer deleted successfully');

      const check = await request(app).get(`/customers/${created.id}`);
      expect(check.status).toBe(404);
    });

    test('returns 404 when deleting a non-existent customer', async () => {
      const res = await request(app).delete('/customers/9999');

      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Customer not found');
    });
  });
});
