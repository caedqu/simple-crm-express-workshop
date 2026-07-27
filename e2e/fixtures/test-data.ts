export type CustomerPayload = {
  name: string;
  address: string;
  salary: number;
};

const API_BASE = process.env.E2E_API_URL ?? 'http://localhost:3000';

/** Customer válido con nombre único por corrida. */
export function uniqueCustomer(overrides: Partial<CustomerPayload> = {}): CustomerPayload {
  const stamp = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  return {
    name: `E2E Customer ${stamp}`,
    address: `Calle E2E ${stamp}`,
    salary: 50000,
    ...overrides,
  };
}

export async function clearCustomersViaApi(): Promise<void> {
  const listRes = await fetch(`${API_BASE}/customers`);
  if (!listRes.ok) {
    throw new Error(`Failed to list customers: ${listRes.status}`);
  }
  const customers = (await listRes.json()) as Array<{ id: number }>;
  await Promise.all(
    customers.map(async ({ id }) => {
      const res = await fetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' });
      if (!res.ok && res.status !== 404) {
        throw new Error(`Failed to delete customer ${id}: ${res.status}`);
      }
    })
  );
}

export async function createCustomerViaApi(
  customer: CustomerPayload
): Promise<CustomerPayload & { id: number }> {
  const res = await fetch(`${API_BASE}/customers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(customer),
  });
  if (!res.ok) {
    throw new Error(`Failed to create customer: ${res.status}`);
  }
  return (await res.json()) as CustomerPayload & { id: number };
}
