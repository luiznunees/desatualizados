# Casamar Automation - Backend

This is the backend API for the Casamar Automation project, built with Express, TypeScript, Prisma, and Puppeteer.

## Prerequisites

- Node.js (v18+)
- PostgreSQL Database
- npm or yarn

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root of the `backend` folder based on `.env.example` (if available) or use the following template:

   ```env
   PORT=3000
   DATABASE_URL="postgresql://user:password@localhost:5432/casamar_db?schema=public"
   JWT_SECRET="your_jwt_secret"
   VISTA_URL="https://crmx.novovista.com.br/vista"
   VISTA_USER="your_vista_login"
   VISTA_PASS="your_vista_password"
   WAHA_API_URL="http://localhost:3000" # URL of running WAHA instance
   WAHA_API_KEY="your_waha_key"
   ```

4. Database Setup:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

## Running the Application

### Development Mode
To run the server with hot-reloading:
```bash
npm run dev
```

### Production Build
To build and run the production version:
```bash
npm run build
npm start
```

## API Features

- **Authentication**: JWT-based login for brokers.
- **Automation**: 
    - Scrape outdated properties from Vista CRM.
    - **New**: Upload PDF export from Vista to parse and process properties without scraping.
- **Messaging**: Integration with WAHA (WhatsApp HTTP API) to send messages to owners.

## PDF Upload Feature

You can now upload a PDF exported from Vista to trigger the automation manually.
- Endpoint: `POST /api/automation/upload-pdf`
- Body: `multipart/form-data` with `file` field.
