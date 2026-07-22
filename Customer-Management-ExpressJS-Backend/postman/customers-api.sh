#!/usr/bin/env bash
# Curls equivalentes a la colección Postman de customers.
# Uso: ./customers-api.sh
# Requiere: curl, jq (solo para capturar customerId del POST)

set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000}"
CUSTOMER_ID="${CUSTOMER_ID:-}"

echo "==> GET /customers (lista)"
curl -sS -X GET "${BASE_URL}/customers" | jq .

echo
echo "==> GET /customers?name=Ana (filtro name)"
curl -sS -X GET "${BASE_URL}/customers?name=Ana" | jq .

echo
echo "==> GET /customers?minSalary=40000&maxSalary=80000 (filtro salary)"
curl -sS -G "${BASE_URL}/customers" \
  --data-urlencode "minSalary=40000" \
  --data-urlencode "maxSalary=80000" | jq .

echo
echo "==> POST /customers (crear)"
CREATE_RESPONSE="$(curl -sS -X POST "${BASE_URL}/customers" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana Pérez",
    "address": "Calle 1, Buenos Aires",
    "salary": 50000
  }')"
echo "${CREATE_RESPONSE}" | jq .

CUSTOMER_ID="$(echo "${CREATE_RESPONSE}" | jq -r '.id')"
echo "customerId=${CUSTOMER_ID}"

echo
echo "==> GET /customers/${CUSTOMER_ID}"
curl -sS -X GET "${BASE_URL}/customers/${CUSTOMER_ID}" | jq .

echo
echo "==> PUT /customers/${CUSTOMER_ID}"
curl -sS -X PUT "${BASE_URL}/customers/${CUSTOMER_ID}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana Actualizada",
    "address": "Nueva dirección",
    "salary": 75000
  }' | jq .

echo
echo "==> DELETE /customers/${CUSTOMER_ID}"
curl -sS -X DELETE "${BASE_URL}/customers/${CUSTOMER_ID}" | jq .

echo
echo "Listo."
