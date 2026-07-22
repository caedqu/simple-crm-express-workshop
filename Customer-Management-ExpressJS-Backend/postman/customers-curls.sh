#!/usr/bin/env bash
# Curls equivalentes a la colección Postman de customers.
# Base: http://localhost:3000
# Orden sugerido: Create → List → Get → Update → Delete

# 1. Listar todos
curl --location 'http://localhost:3000/customers'

# 2. Listar filtrando por nombre
curl --location 'http://localhost:3000/customers?name=Ana'

# 3. Listar filtrando por rango de salario
curl --location 'http://localhost:3000/customers?minSalary=40000&maxSalary=80000'

# 4. Crear customer
curl --location 'http://localhost:3000/customers' \
  --header 'Content-Type: application/json' \
  --data '{
    "name": "Ana Pérez",
    "address": "Calle 1, Buenos Aires",
    "salary": 50000
  }'

# 5. Obtener por id (reemplazar 1 por el id devuelto en Create)
curl --location 'http://localhost:3000/customers/1'

# 6. Actualizar
curl --location --request PUT 'http://localhost:3000/customers/1' \
  --header 'Content-Type: application/json' \
  --data '{
    "name": "Ana Actualizada",
    "address": "Nueva dirección",
    "salary": 75000
  }'

# 7. Eliminar
curl --location --request DELETE 'http://localhost:3000/customers/1'
