# TaskFlow

Aplicación web responsive para la gestión personal de tareas, desarrollada incrementalmente mediante TDD.

## Requisitos

- Node.js 24 y npm, o
- Docker con Docker Compose.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Verificaciones

```bash
npm test
npm run test:e2e
npm run lint
npm run build
```

La primera ejecución E2E requiere instalar Chromium:

```bash
npx playwright install chromium
```

## Docker

Opcionalmente, copia `.env.example` como `.env` y modifica las credenciales locales. Después ejecuta:

```bash
docker compose up --build
```

Los servicios son:

- `app`: aplicación Next.js en el puerto `3000`.
- `database`: PostgreSQL en el puerto `5432`.

El volumen `postgres_data` conserva los archivos de PostgreSQL aunque se recreen los contenedores. `docker compose down` conserva el volumen; `docker compose down -v` lo elimina junto con sus datos.

La ETAPA 0 solo prepara PostgreSQL. La conexión funcional y el esquema se incorporarán cuando una historia autorizada los necesite.

## Estructura

```text
src/app/                 App Router y composición de páginas
src/features/tasks/      Dominio, aplicación, infraestructura y UI de tareas
src/shared/              Código realmente compartido
tests/e2e/               Pruebas Playwright
docs/testing/            Matriz y evidencias de pruebas
```

## Metodología

Cada etapa se desarrolla de forma independiente con el ciclo RED → GREEN → REFACTOR. No se implementa una historia nueva sin aprobación explícita del checkpoint anterior.
