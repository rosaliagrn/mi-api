# Users API (TypeScript + Express + Docker)

A simple REST API for managing users, built with **TypeScript** and **Express**, and fully containerized with **Docker**.  
This API provides basic **CRUD operations** for users with persistent storage using a JSON file (`db.json`).

---

## Features

- List users
- Get a user by ID
- Create a new user
- Update an existing user
- Delete a user
- Fully typed with TypeScript
- Easy to run locally or inside a Docker container

---

## Tech Stack

- **Node.js** 18+
- **TypeScript** 5+
- **Express**
- **uuid** for unique user IDs
- **Docker** for containerization

---

## Project Structure

mi-api/
├─ src/
│ ├─ app.ts # Express app & routes
│ ├─ server.ts # Server entrypoint
│ ├─ db.ts # Simple JSON file "database"
│ └─ routes.ts # Optional: route definitions
├─ db.json # JSON file storing users
├─ package.json
├─ tsconfig.json
├─ Dockerfile
└─ .dockerignore

---

## Installation (Local Development)

```bash
# Clone repo

git clone <repo-url>
cd mi-api

# Install dependencies

npm install

# Run in development mode (auto-reload)

npm run dev
