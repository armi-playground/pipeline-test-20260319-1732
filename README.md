# Pipeline Test Project

A simple full-stack application with a Rust (Axum) backend API and a React + TypeScript frontend.

## Structure

```
├── backend/       # Rust + Axum API server (port 3001)
│   └── src/
│       └── main.rs
├── frontend/      # React + TypeScript + Vite (to be built)
│   └── README.md
```

## Backend

```bash
cd backend
cargo run
```

The backend serves:
- `GET /health` — Health check with uptime and version
- `GET /api/items` — List of items (JSON)

## Frontend

The frontend has not been implemented yet. See `frontend/README.md` for the planned API integration points.
