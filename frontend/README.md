# Frontend

This directory is where the frontend application should live.

The frontend should be a React + TypeScript application (using Vite) that:

1. Connects to the backend API at `http://localhost:3001`
2. Displays the list of items from `GET /api/items`
3. Shows the backend health status from `GET /health`
4. Has a clean, modern UI

## Backend API

The backend exposes two endpoints:

- `GET /health` — Returns `{ status, uptime_seconds, version }`
- `GET /api/items` — Returns an array of `{ id, name, description }`

## Getting Started

The frontend has not been built yet. See the project issue for requirements.
