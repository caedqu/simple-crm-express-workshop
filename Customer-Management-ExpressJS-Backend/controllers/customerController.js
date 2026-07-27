const customerService = require('../services/customerService');
const { buildCustomerFilters } = require('../utils/buildCustomerFilters');
const { customersToCsv } = require('../utils/customersToCsv');

function handleError(res, error) {
  const status = error.statusCode || 500;
  res.status(status).json({ message: error.message });
}

function localDateFilename() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `customers-${year}-${month}-${day}.csv`;
}

async function list(req, res) {
  try {
    const filters = buildCustomerFilters(req.query);
    const customers = await customerService.listCustomers(filters);
    res.json(customers);
  } catch (error) {
    handleError(res, error);
  }
}

async function exportCsv(req, res) {
  try {
    const filters = buildCustomerFilters(req.query);
    const customers = await customerService.listCustomers(filters);
    const csv = customersToCsv(customers);

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${localDateFilename()}"`
    );
    res.send(csv);
  } catch (error) {
    handleError(res, error);
  }
}

async function getById(req, res) {
  try {
    const customer = await customerService.getCustomer(Number(req.params.id));
    res.json(customer);
  } catch (error) {
    handleError(res, error);
  }
}

async function create(req, res) {
  try {
    const customer = await customerService.createCustomer({
      name: req.body.name,
      address: req.body.address,
      salary: Number(req.body.salary),
    });
    res.status(201).json(customer);
  } catch (error) {
    handleError(res, error);
  }
}

async function update(req, res) {
  try {
    const customer = await customerService.updateCustomer(Number(req.params.id), {
      name: req.body.name,
      address: req.body.address,
      salary: Number(req.body.salary),
    });
    res.json(customer);
  } catch (error) {
    handleError(res, error);
  }
}

async function remove(req, res) {
  try {
    await customerService.deleteCustomer(Number(req.params.id));
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = {
  list,
  exportCsv,
  getById,
  create,
  update,
  remove,
};
