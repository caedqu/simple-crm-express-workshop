const { stringify } = require('csv-stringify/sync');

const COLUMNS = ['id', 'name', 'address', 'salary'];

/**
 * Serialize customers to a UTF-8 CSV string with header.
 * Always includes the header row, even when customers is empty.
 */
function customersToCsv(customers = []) {
  return stringify(customers, {
    header: true,
    columns: COLUMNS,
  });
}

module.exports = { customersToCsv, COLUMNS };
