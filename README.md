# Multi-Device Task Hub

A responsive full-stack web application built with **React + Vite** and **Express.js** for the **Web Dev II — Multi-Device Application (`CCO5104-20`)** assessment.

The app supports full CRUD operations (`GET`, `POST`, `PATCH`, `DELETE`), category filtering, completion toggling, and persistent JSON file storage (`server/tasks.json`), designed mobile-first to work smoothly across phones, tablets, and desktop screens.

---

## Features

- **Full-Stack CRUD:** Create, view, toggle completion (`Done` / `Undo`), and delete tasks via a RESTful Express API.
- **File Persistence:** Tasks are automatically saved to `server/tasks.json` so data survives server restarts.
- **Category Filtering:** Instant client-side filtering across `All`, `Study`, `UI`, and `Backend`.
- **Responsive Mobile-First UI:** Single-column layout on mobile (`< 768px`) transitioning to a two-column grid on tablets and desktops (`>= 768px`).
- **Dark Theme & High Contrast:** Accessible slate palette with clear visual feedback and error handling.

---

## Project Structure

```text
multi-device-app/
├── client/                 # React + Vite front-end (port 5173)
│   ├── src/
│   │   ├── App.jsx         # Main component, state & API calls
│   │   ├── App.css         # Mobile-first responsive styles
│   │   └── index.css       # Clean global reset
│   └── package.json
├── server/                 # Express.js back-end (port 3001)
│   ├── index.js            # REST API routes & file persistence
│   ├── tasks.json          # Persistent JSON data store (auto-created)
│   └── package.json
├── .gitignore
└── README.md
```

---

## Getting Started (Local or GitHub Codespaces)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm`

### 1. Start the Back-End Server (Express)
Open a terminal and run:
```bash
cd server
npm install
node index.js
```
The Express API will start on **port `3001`**.

> **GitHub Codespaces Note:** Open the **Ports** tab, find port `3001`, right-click it, and set **Port Visibility** to **Public**. Copy the forwarded URL for port `3001` and update `API_BASE` at the top of `client/src/App.jsx` if your Codespaces URL changes after importing to the organisation repository.

### 2. Start the Front-End Client (React + Vite)
Open a second terminal and run:
```bash
cd client
npm install
npm run dev
```
Open the forwarded URL for **port `5173`** (or `http://localhost:5173` locally) to view the app.

---

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Returns a plain-text status message confirming the API is running. |
| `GET` | `/api/tasks` | Returns all tasks stored in `server/tasks.json`. |
| `POST` | `/api/tasks` | Creates a new task (`{ title, category }`). Returns `201 Created`. |
| `PATCH` | `/api/tasks/:id` | Toggles the `done` status of a task by ID. |
| `DELETE` | `/api/tasks/:id` | Deletes a task by ID and updates `server/tasks.json`. |

---

## Importing to the Organisation Repository

Once the official `CCO5104-20` organisation repository is available:
1. Ensure `node_modules/` is ignored via `.gitignore`.
2. Push your code (`client/`, `server/`, `.gitignore`, and `README.md`) to the new repository.
3. In the new Codespace, make port `3001` **Public** and update `API_BASE` in `client/src/App.jsx` to match the new forwarded URL.