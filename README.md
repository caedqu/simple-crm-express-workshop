# Simple CRM — Express Workshop

CRM mínimo para gestionar **clientes** e **interacciones**, construido con Node.js + Express y MySQL. Incluye API REST y un frontend HTML estático.

Material del workshop **Augmented Developer (Node.js + Express)** — fork basado en [Nugi29](https://github.com/Nugi29).

## Características

- CRUD completo de customers (`name`, `address`, `salary`)
- Filtros por nombre y rango de salario
- Interactions anidadas bajo cada customer
- Seed automático al primer arranque (datos de ejemplo)
- UI nativa (HTML + Bootstrap + `fetch`)

## Stack

| Capa | Tecnología |
|------|------------|
| API | Node.js, Express 5, mysql2 |
| UI | HTML, Bootstrap 5, JavaScript vanilla |
| Base de datos | MySQL 8 (Docker Compose) |

## Requisitos

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) y Docker Compose (para MySQL)

## Inicio rápido

```bash
# 1. Levantar MySQL
docker compose up -d

# 2. Instalar dependencias y arrancar la API
cd Customer-Management-ExpressJS-Backend
npm install
npm start
```

La API queda en **http://localhost:3000**.

Para la UI, abrí en el navegador:

```
Customer-Management-Native-Frontend/index.html
```

Verificación rápida:

```bash
curl http://localhost:3000/customers
```

## Estructura del repositorio

```
├── Customer-Management-ExpressJS-Backend/   # API REST
│   ├── controllers/                         # HTTP (req/res)
│   ├── services/                            # Reglas de negocio
│   ├── repositories/                        # Acceso a datos (SQL)
│   ├── routes/                              # Endpoints
│   ├── database/                            # Conexión, schema, seed
│   └── tests/                               # Plantillas (paso 06 del workshop)
├── Customer-Management-Native-Frontend/     # UI estática
├── docker-compose.yml                       # MySQL
└── docs/workshop/                           # Guías de ejercicios
```

Arquitectura en capas: **Routes → Controllers → Services → Repositories → MySQL**.

## API

Base URL: `http://localhost:3000`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/customers` | Listar (opcional: `?name=`, `?minSalary=&maxSalary=`) |
| `POST` | `/customers` | Crear |
| `GET` | `/customers/:id` | Obtener por ID |
| `PUT` | `/customers/:id` | Actualizar |
| `DELETE` | `/customers/:id` | Eliminar (incluye sus interactions) |
| `GET` | `/customers/:id/interactions` | Listar interactions |
| `POST` | `/customers/:id/interactions` | Crear interaction |

**Customer** — body JSON:

```json
{ "name": "Ana", "address": "Calle 1", "salary": 50000 }
```

**Interaction** — body JSON:

```json
{ "description": "Llamada de seguimiento", "interactionDate": "2025-03-10" }
```

## Configuración

Variables opcionales (ver `.env.example` en el backend). Los defaults coinciden con `docker-compose.yml`:

| Variable | Default | Descripción |
|----------|---------|-------------|
| `PORT` | `3000` | Puerto de la API |
| `DB_HOST` | `localhost` | Host MySQL |
| `DB_USER` | `root` | Usuario |
| `DB_PASSWORD` | `1234` | Password |
| `DB_NAME` | `customer_manage` | Base de datos |
| `RUN_SEED` | `true` | Seed al arrancar si la tabla está vacía |

El frontend apunta a la API vía `Customer-Management-Native-Frontend/config.js` (`API_BASE`).

## Workshop

Estado actual del repo: **pasos 01–03** (proyecto corriendo con MySQL).

| Paso | Objetivo |
|------|----------|
| 04 | Migrar MySQL → SQLite (`better-sqlite3`) — ver [docs/workshop/04-mysql-to-sqlite.md](docs/workshop/04-mysql-to-sqlite.md) |
| 05 | Desactivar el seed en el arranque |
| 06 | Implementar tests con Jest + Supertest — ver [tests/README.md](Customer-Management-ExpressJS-Backend/tests/README.md) |

## Licencia

ISC
