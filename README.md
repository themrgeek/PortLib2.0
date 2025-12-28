# PortLib - Portable Library Management System

This is the authentication microservice for PortLib.

## Prerequisites
- Docker and Docker Compose
- Supabase account and project

## Setup
1. Create a `.env` file in `services/auth-service/` with the following variables:
   ```env
   PORT=5000
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   EMAIL_FROM=PortLib <noreply@portlib.com>
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```

2. Run the SQL script in `services/auth-service/schema.sql` in your Supabase SQL Editor to set up the `profiles` table.

3. Start the system:
   ```bash
   docker-compose up --build
   ```

## API Endpoints (via Nginx HTTPS)
- **POST** `https://localhost/api/auth/register`: Register a new student.
- **POST** `https://localhost/api/auth/login`: Login and receive a JWT.
- **PATCH** `https://localhost/api/auth/update-password`: Update password (requires Authorization header).
- **GET** `https://localhost/api/auth/profile`: Get profile details (requires Authorization header).

## Security
- Nginx provides HTTPS with self-signed certificates.
- Supabase Row Level Security (RLS) is configured for the `profiles` table.

