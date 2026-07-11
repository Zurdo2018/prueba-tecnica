# Prueba Técnica — CRUD de Usuarios

Sistema CRUD de usuarios con React (frontend) y Laravel (backend), base de datos PostgreSQL.

## Requisitos
- PHP >= 8.2, Composer
- PostgreSQL
- Node.js >= 18

## Base de datos
1. Crear la base: `CREATE DATABASE "PruebaGF";`
2. Importar el script: `psql -U postgres -d PruebaGF -f database/PruebaGF.sql`

## Backend
    cd backend
    composer install
    cp .env.example .env
    php artisan key:generate
    # configurar credenciales de PostgreSQL en .env
    php artisan migrate
    php artisan serve
API disponible en http://localhost:8000/api/usuarios

## Frontend
    cd frontend
    npm install
    npm run dev
App disponible en http://localhost:5173

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/usuarios | Listar |
| POST | /api/usuarios | Crear |
| GET | /api/usuarios/{id} | Consultar |
| PUT | /api/usuarios/{id} | Actualizar |
| DELETE | /api/usuarios/{id} | Eliminar |