# Casamar Automation - Frontend

This is the frontend dashboard for the Casamar Automation project, built with React, TypeScript, Vite, and Shadcn UI.

## Prerequisites

- Node.js (v18+)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root of the `frontend` folder if needed to overwrite defaults:

   ```env
   VITE_API_URL="http://localhost:3000/api"
   ```

## Running the Application

### Development Mode
To start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Production Build
To build for production:
```bash
npm run build
```
To preview the production build:
```bash
npm run preview
```

## Features

- **Dashboard**: View automation stats.
- **Automation Control**: 
    - Start automatic Vista scraping.
    - **Upload PDF**: Upload an exported PDF from Vista to process properties manually.
- **Owners & Messages**: Manage contacts and view message history.

## Development Notes

- **Components**: UI components are located in `src/components/ui` (Shadcn).
- **Services**: API calls are centralized in `src/services`.
