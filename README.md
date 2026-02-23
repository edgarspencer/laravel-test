# Blog Application – Nuxt 3 + Laravel 12

A simple blog application with a Laravel 12 API backend and Nuxt 3 frontend.

## Project Structure

```
/backend   — Laravel 12 API
/frontend  — Nuxt 3 SPA
```

## Getting Started

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

The API will be available at `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint          | Description       |
|--------|-------------------|--------------------|
| GET    | /api/blogs        | List all blogs     |
| GET    | /api/blogs/{blog} | Get a single blog  |
| POST   | /api/blogs        | Create a new blog  |
| PUT    | /api/blogs/{blog} | Update a blog      |
