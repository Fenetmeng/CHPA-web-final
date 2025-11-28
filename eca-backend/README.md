# ECA Backend (Docker + PostgreSQL)
This backend is ready to run with Docker Compose (Postgres + Node API).
## Run with Docker Compose (recommended)
1. docker compose up --build
2. API will be available at http://localhost:4000
3. Swagger UI: http://localhost:4000/api-docs
## Notes for Render
- Create a new Web Service on Render and connect to this repo's backend folder.
- Set start command: `npm start`
- Render will build the Dockerfile. For managed Postgres on Render, set DATABASE_URL accordingly.
