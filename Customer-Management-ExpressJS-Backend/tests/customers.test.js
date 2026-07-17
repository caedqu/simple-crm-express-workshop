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
