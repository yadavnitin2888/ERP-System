# CoreERP — Full-Stack Enterprise Resource Planning System

A full-stack ERP web application built with Angular 19, NestJS, Remult, and PostgreSQL. It unifies accounting, general ledger, HR, payroll, attendance, and role-based user management across multiple centers in a responsive PrimeNG and Tailwind CSS interface.

![ERP App Overview](./public/cover.png)

## Tech Stack

- **[Angular 19](https://angular.dev/)** — Component-based frontend framework
- **[NestJS 11](https://nestjs.com/)** — Modular Node.js backend framework
- **[Remult](https://remult.dev/)** — Full-stack, type-safe CRUD & RPC layer
- **[PostgreSQL](https://www.postgresql.org/)** — Relational database (via `pg` & Knex)
- **[PrimeNG](https://primeng.org/) & [Tailwind CSS](https://tailwindcss.com/)** — UI components and utility-first styling

## Features

- **Multi-Center Operations**: Configure and manage centers (`CenterMaster`)
- **Accounting & Budget**: General ledger, general accounts, cash receive/payment, transfers, and account statements
- **Human Resources**: Employee directory, salary heads, payroll, and attendance tracking
- **Role-Based Access Control**: Users, roles, and permissions management with `bcryptjs` authentication
- **API Docs & Admin UI**: Swagger docs (`/api/docs`) and Remult Admin UI (`/api/admin`)

## Prerequisites

- **Node.js v20+** and **npm**
- **PostgreSQL** server running locally (default port `5432`)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your PostgreSQL credentials:

   ```bash
   cp .env.example .env
   ```

   Key variables in `.env`:

   ```env
   POSTGRES_HOST=127.0.0.1
   POSTGRES_DATABASE=erp_db
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=your_password
   POSTGRES_PORT=5432
   ```

   Make sure the target database (e.g. `erp_db`) exists in PostgreSQL:

   ```sql
   CREATE DATABASE erp_db;
   ```

3. **Run in development (two terminals)**

   - **Terminal 1 — Backend** (`http://localhost:3002`):

     ```bash
     npm run dev-node
     ```

   - **Terminal 2 — Frontend** (`http://localhost:4200`, proxied to `/api`):

     ```bash
     npm run dev
     ```

4. **First-time setup**

   Open `http://localhost:4200` in your browser:
   - Complete the initial center setup at `/setup` (if no active center exists yet).
   - Create an account at `/sign-up` or sign in at `/sign-in`.

## Production Build

```bash
npm run build
npm run start
```
