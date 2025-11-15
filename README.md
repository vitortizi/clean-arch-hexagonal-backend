## Backend - Cod3r

Project developed while following the [Udemy course](https://www.udemy.com/share/109qto3@lpua1PYMv4fG2UbixCNhmKyOrxz3wFXh0vazc-DiQTbsgf0GoOxJT955CuZPdhcE/) by Cod3r.

Node.js + Express API that exposes user registration/authentication operations and product queries, keeping a clear separation between core-domain layers and infrastructure (external).

### Key technologies

- Node.js + TypeScript
- Express 5
- PostgreSQL (via `pg-promise`)
- JWT + BCrypt for authentication
- Docker Compose to provision the local database
- Jest for unit tests

### Prerequisites

- Node.js >= 18
- npm
- Docker + Docker Compose (to run PostgreSQL)

### Setup

Create a `.env` file at the repo root with the required variables:

```bash
API_PORT=4000
JWT_SECRET=change-me-to-a-strong-secret
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=archhex
DB_USER=docker
DB_PASSWORD=docker
```

### Running the project

```bash
npm install
docker compose up -d            # starts the database with the scripts in /init
npm run dev                     # starts the server in watch mode
```

### Tests

```bash
npm test
```

### Endpoints

| Method | Route                | Description                            | Authentication |
| ------ | -------------------- | -------------------------------------- | -------------- |
| POST   | `/api/auth/register` | Creates a user by hashing the password | No             |
| POST   | `/api/auth/login`    | Authenticates and returns a JWT        | No             |
| GET    | `/api/products/:id`  | Fetches the details of a product       | JWT Bearer     |

### Flow (Mermaid)

```mermaid
flowchart LR
  User[HTTP Client] -->|JSON| API[Express Controllers]
  API -->|DTO| UseCases[Use Cases]
  UseCases --> Repo[(Repositories)]
  Repo --> DB[(PostgreSQL)]
  API -. JWT .-> Auth[Auth Middleware]
  Auth --> API
```

### Project structure

- `src/core`: business rules (models, use cases, ports)
- `src/external/api`: Express controllers and authentication middleware
- `src/external/auth`: JWT/BCrypt providers
- `src/external/db`: Postgres connection and concrete repositories
- `init`: SQL scripts executed when the database container starts
