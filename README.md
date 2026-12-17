# SchoolOS

The operating system for school that handles student registration, teacher/staff management, classroom management, school fess payment, class attendance tracker, and so more.

![SchoolOS Dashboard](./marketing/Screenshot%20From%202026-12-12%2023-33-29.png)

> This project is highly still under development with most features not added yet!

## Test DEMO

email: ada.okafor@example.com
password: DemoPass123!

## Features (Built already)

1. Role based authentication system
2. Academic Session and Term Management, and Classroom management

## Tech Stack

Frontend:

- NextJS
- TailwindCSS
- Shadcn
- HeyApi
- Zustand

Backend:

- NestJS
- Prisma ORM
- PostgreSQL
- Swagger

## Plans for this project

Complete an MVP which includes:

1. A working Student Registration System
2. A working Teacher/Staff Management System
3. A working Class Room Attendance System
4. A working Class assessment System

The rest are future plans

## Running this locally

This is a monorepo with two workspaces managed with PNPM.

1. Setup ENV
   In both `~/frontend` and `~/backend` there are `.env.example` included, you can copy those variables into a `.env` file in the `~/frontend` and `~/backend`.
2. Intall the dependencies needed for the project to run

   ```bash
   pnpm install
   ```

3. Running the Frontend Alone

   ```bash
   cd frontend
   pnpm dev
   ```

4. Running the Backend Alone

   ```bash
   cd backend
   pnpm start:dev
   ```

5. Running the both together
   In the root directory, run:
   ```bash
   pnpm dev
   ```
   This starts up the frontend and backend server together

## Contributing

Feel free to create a PR and make changes
