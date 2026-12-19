# Personal portfolio

React + Vite + Tailwind frontend in `frontend/` and Laravel REST API in `backend/`, backed by MySQL. The public portfolio reads published content from Laravel. Admin changes are stored in MySQL and uploads go to Laravel's public storage disk.

## Requirements

- Node.js 20 or newer
- PHP 8.3 or newer with `pdo_mysql`, `fileinfo`, `openssl`, and `mbstring`
- Composer
- XAMPP with Apache and MySQL (or another MySQL 8 server)

## Setup

1. Start MySQL from the XAMPP control panel. In phpMyAdmin, create a database named `portfolio` using `utf8mb4`.
2. In `backend`, copy `.env.example` to `.env`. Set `DB_DATABASE=portfolio`, `DB_USERNAME=root`, and the MySQL password for your XAMPP install. Set a unique `ADMIN_PASSWORD` and a long random `APP_KEY` is generated with `php artisan key:generate`.
3. From `backend`, run `composer install`, `php artisan key:generate`, `php artisan migrate --seed`, and `php artisan storage:link`.
4. In the project root, run `npm install` and `npm run dev`.
5. In another terminal, run `php artisan serve` from `backend`. Vite proxies `/api` and `/storage` to Laravel at `http://127.0.0.1:8000`.
6. Open the Vite URL. Sign in at `/admin/login` with `ADMIN_USERNAME` and `ADMIN_PASSWORD` from `backend/.env`.

## API overview

- `GET /api/portfolio` public published profile and portfolio data
- `POST /api/contact` validated public contact form
- `POST /api/admin/login` admin login; returns an opaque bearer token
- Protected `/api/admin/*` endpoints manage profile, uploads, education, skills, experience, projects, gallery, categories, messages, and settings

Uploads accept JPG, PNG, WebP, GIF, and PDF files up to 10 MB. Use `kind=image` for imagery and `kind=cv` for CV PDFs. Laravel serves saved files through `/storage` after `storage:link`.

## XAMPP / Apache

For local API development, Laravel's `php artisan serve` avoids Apache rewrite configuration. To use Apache virtual hosts, point the document root to `backend/public` (never the backend project root), enable `mod_rewrite`, and allow `.htaccess` overrides. Vite remains the frontend development server. For production, build with `npm run build` and serve the generated `dist` files through a web server configured to forward `/api` and `/storage` to Laravel.

Personal information starts with editable placeholders. Change it from Admin → Profile before publishing.
