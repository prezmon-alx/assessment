# Yum! Brands Franchise Dashboard

Internal dashboard for Yum! Brands franchise owners to monitor store financial performance across Taco Bell, KFC, and Pizza Hut.

## Stack

- Laravel 12 + Inertia.js + React + Tailwind CSS
- Spatie Laravel Permission (roles & permissions)
- Laravel Queues (background CSV export)
- Mailtrap (email delivery)

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/prezmon-alx/assessment.git
cd assessment
composer install
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
php artisan key:generate
```

Update `.env`:

```env
DB_DATABASE=your_database_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password

QUEUE_CONNECTION=database

MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
MAIL_FROM_ADDRESS="noreply@yumbrands.com"
MAIL_FROM_NAME="Yum! Brands"

APP_URL=http://127.0.0.1:8000
```

### 3. Run migrations and seed

```bash
php artisan migrate:fresh --seed
php artisan storage:link
```

### 4. Start the app (3 terminals)

```bash
php artisan serve
npm run dev
php artisan queue:work
```

Visit `http://127.0.0.1:8000`

---

## Demo Credentials

| Role    | Email                  | Password |
|---------|------------------------|----------|
| Admin   | admin@yumbrands.com    | password |
| Owner 1 | owner@demo.com         | password |
| Owner 2 | jane@demo.com          | password |

---

## How It Works

**Admin** logs in at `/admin` and manages brands, stores, and franchise owners — including assigning stores to owners.

**Franchise owners** log in and see only their assigned stores. They can switch between brands, view daily financial data with charts, and export store data as a CSV delivered via email.

The CSV export runs as a **background queue job** — the user gets immediate feedback and receives an email with the download link once complete.

---

## Time

- Estimated: 12–18 hours
- Actual: 15 hours