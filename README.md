# Todo App - README

## 1. Instalación

### Requisitos previos

- Docker y Docker Compose instalados

### Instalación con Docker

```bash
docker-compose up --build
```

Esto levantará los servicios de base de datos, backend y frontend en modo productivo.

### Instalación local (sin Docker)

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## 2. Comandos de ejecución

### Con Docker

```bash
docker-compose up --build
```

- Backend: http://localhost:3001
- Frontend: http://localhost

### Local (sin Docker)

```bash
# Backend
cd backend
npm run start:dev

# Frontend
cd ../frontend
npm run dev
```

- Backend: http://localhost:3001
- Frontend: http://localhost:5173

## 3. Estructura del proyecto

```
fullstack-test-evol/
├── backend/                        # API NestJS
│   ├── config/                     # Configuración DB
│   ├── migrations/                 # Migraciones Sequelize
│   ├── seeders/                    # Seeds de datos
│   ├── test/                       # Tests de integración
│   ├── src/
│   │   ├── errors/                 # Manejo de errores
│   │   └── modules/
│   │       └── tasks/              # Módulo de tareas
│   │           ├── controllers/    # Endpoints
│   │           ├── dto/            # Data Transfer Objects
│   │           ├── models/         # Modelo Sequelize
│   │           ├── repositories/   # Acceso a datos
│   │           └── services/       # Lógica de negocio
├── frontend/                       # App React + Vite
│   ├── public/                     # Archivos estáticos
│   └── src/
│       ├── assets/                 # Imágenes y recursos
│       ├── components/             # Componentes reutilizables
│       ├── pages/                  # Páginas principales
│       ├── store/                  # Redux store y slices
│       ├── services/               # Servicios de API
│       ├── hooks/                  # Custom hooks
│       └── test/                   # Tests unitarios
└── README.md
```

## 4. Variables de entorno necesarias

### Backend

- DB_HOST=postgres
- DB_PORT=5432
- DB_USERNAME=postgres
- DB_PASSWORD=password
- DB_DATABASE=todoapp_dev
- NODE_ENV=development
- FRONTEND_URL=http://localhost

### Frontend

- VITE_APP_API_URL=http://localhost:3001/api
- NODE_ENV=production

> Las variables ya están configuradas en el docker-compose.yml. Si quieres levantar el proyecto de manera local, crea un archivo `.env` en cada carpeta y copia las variables correspondientes.
