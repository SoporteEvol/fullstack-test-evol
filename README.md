Evol Todo — Prueba Técnica Fullstack

Aplicación Todo List con React + Vite + TS en el frontend y NestJS + Sequelize + PostgreSQL en el backend. Incluye Docker/Compose, migraciones/seeds, filtros, ordenamiento, etiquetas y tests básicos.

*** Configuración de entorno ***
Backend (apps/backend/.env)
BACKEND_PORT=3000

# DB (usar estos valores en Docker; en local puedes poner host=localhost)
DATABASE_HOST=db
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASS=postgres
DATABASE_NAME=evol_todo

Frontend (apps/frontend/.env)
VITE_API_URL=http://localhost:3000

*** Cómo correr el proyecto ***
Opción A — Con Docker (recomendada)
# desde la raíz del repo
docker compose up -d        

# levanta db, backend y frontend

# correr migraciones y seed dentro del contenedor de backend:
docker compose exec backend pnpm migrate
docker compose exec backend pnpm seed

Frontend: http://localhost:5173

Backend: http://localhost:3000

DB: puerto 5432 (contenedor db)

** Logs útiles:

docker compose logs -f backend
docker compose logs -f frontend

*** Opción B — Local sin Docker ***

Base de datos: crea evol_todo en PostgreSQL y actualiza apps/backend/.env.

** Backend

cd apps/backend
pnpm install
pnpm migrate
pnpm seed
pnpm start:dev
# => Backend en http://localhost:3000

** Frontend

cd ../frontend
pnpm install
pnpm dev
# => Frontend en http://localhost:5173

*** Tests ***
Backend (Jest)
cd apps/backend
pnpm test            # unitarios
pnpm test:coverage   # con cobertura

Frontend (Vitest + RTL)
cd apps/frontend
pnpm test            # corre con cobertura


//Se agregó configuración de setupFiles y cobertura con @vitest/coverage-v8.
//Cobertura objetivo: ~50% 

*** Estructura del proyecto ***
apps/
  backend/
    src/
      app.module.ts
      main.ts
      tasks/
        dto/                
        tasks.controller.ts # Endpoints REST
        tasks.service.ts    # Lógica, filtros, asociación con tags
      tags/
        tags.controller.ts  # Listado de etiquetas
      models/
        task.model.ts       # Task (belongsToMany Tags)
        tag.model.ts        # Tag (belongsToMany Tasks)
        taskTag.model.ts    # Tabla pivote
      database/
        migrations/         # Migraciones Sequelize
        seeders/            # Datos iniciales
        sequelize-config.js
    Dockerfile
    jest.config.js
    .sequelizerc
    .env (ver arriba)

  frontend/
    src/
      pages/
        TasksPage.tsx       # Listado + filtros + creación rápida
        EditTaskPage.tsx    # Edición
      tasks/
        tasksSlice.ts       # Redux slice + thunks
        types.ts
      ui/
        TaskForm.tsx        # Formik + Yup (normaliza tags)
      utils/
        redux.ts            # hooks typed
      services/
        api.ts              # Axios baseURL
      App.tsx / main.tsx
      setupTests.ts         # Vitest setup (jest-dom, user-event)
    Dockerfile
    vite.config.ts

*** API ***

Base URL: http://localhost:3000/api

Tasks
GET    /tasks    (query: search, completed, tag, dueFrom, dueTo, sortBy, order)
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id


Ejemplo GET /tasks

curl "http://localhost:3000/api/tasks?search=crud&completed=false&sortBy=createdAt&order=DESC"


Body mínimo POST /tasks

{
  "title": "Mi tarea",
  "description": "Opcional",
  "dueDate": "2025-08-18",
  "tags": ["backend","infra"]
}

Tags
GET /tags



