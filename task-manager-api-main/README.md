# Task Manager API

A production-style backend REST API for managing tasks — built collaboratively to learn backend engineering, system design, and the art of reverse engineering AI-assisted code.

---

## Project Description

This project is a fully structured REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**. It supports creating, reading, updating, deleting, and completing tasks — with filtering, sorting, and pagination on the list endpoint.

The goal isn't just to have a working API. The real goal is for **Kartik** and **Akshit** to deeply understand every line of this codebase — by reading it, reverse-engineering it, rebuilding it independently, and then comparing their implementations.

---

## Tech Stack

| Layer         | Technology         |
|---------------|--------------------|
| Runtime       | Node.js            |
| Framework     | Express.js         |
| Database      | MongoDB (Atlas or local) |
| ODM           | Mongoose           |
| Environment   | dotenv             |
| Dev Server    | nodemon            |

---

## Data Flow

Understanding how a request travels through the system is the most important thing to learn from this project:

```
Client Request
     │
     ▼
Express (app.js)        ← parses JSON, sets up middleware
     │
     ▼
Routes (routes/)        ← maps URL + HTTP method to a controller function
     │
     ▼
Controllers (controllers/)  ← handles logic: validate, call DB, send response
     │
     ▼
Mongoose (models/)      ← defines schema, validates data, talks to MongoDB
     │
     ▼
MongoDB                 ← stores and retrieves documents
     │
     ▼
JSON Response           ← sent back to the client
```

If anything goes wrong at any step, the error flows to:

```
Error → next(error) → errorHandler middleware → JSON error response
```

---

## Folder Structure

```
task-manager-api/
├── config/
│   └── db.js                 # MongoDB connection logic
├── controllers/
│   └── taskController.js     # All request/response logic
├── middleware/
│   ├── errorHandler.js       # Global error handler
│   └── notFound.js           # 404 handler
├── models/
│   └── Task.js               # Mongoose schema + model
├── routes/
│   └── taskRoutes.js         # Route definitions
├── utils/
│   └── apiFeatures.js        # Filter / sort / paginate helper
├── app.js                    # Express app setup
├── server.js                 # Entry point — connects DB + starts server
├── .env.example              # Sample environment variables
├── .gitignore
└── package.json
```

---

## API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method   | Endpoint              | Description                          |
|----------|-----------------------|--------------------------------------|
| `POST`   | `/api/tasks`          | Create a new task                    |
| `GET`    | `/api/tasks`          | Get all tasks (filter/sort/paginate) |
| `GET`    | `/api/tasks/:id`      | Get a single task by ID              |
| `PUT`    | `/api/tasks/:id`      | Update a task (partial or full)      |
| `PATCH`  | `/api/tasks/:id/complete` | Mark a task as completed         |
| `DELETE` | `/api/tasks/:id`      | Delete a task                        |

### Query Parameters for `GET /api/tasks`

| Param      | Example                     | Effect                          |
|------------|-----------------------------|---------------------------------|
| `priority` | `?priority=high`            | Filter by priority              |
| `completed`| `?completed=false`          | Filter by completion status     |
| `sort`     | `?sort=-createdAt`          | Sort (use `-` for descending)   |
| `page`     | `?page=2`                   | Pagination page number          |
| `limit`    | `?limit=5`                  | Results per page                |
| `dueDate`  | `?dueDate[lte]=2024-12-31`  | Advanced filter (gte/lte/gt/lt) |

---

## Task Schema

```json
{
  "title":       "string (required, max 100 chars)",
  "description": "string (optional, max 500 chars)",
  "priority":    "low | medium | high  (default: medium)",
  "dueDate":     "ISO 8601 date string (optional)",
  "completed":   "boolean (default: false)",
  "createdAt":   "auto-generated timestamp",
  "updatedAt":   "auto-generated timestamp"
}
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager-api.git
cd task-manager-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Then edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
NODE_ENV=development
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Run the server

```bash
# Development (auto-restarts on file change)
npm run dev

# Production
npm start
```

You should see:
```
MongoDB Connected: localhost
Server running in development mode on port 5000
```

### 5. Test the API

Use **Postman**, **Thunder Client** (VS Code), or `curl`:

```bash
# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express", "priority": "high"}'

# Get all tasks
curl http://localhost:5000/api/tasks

# Mark complete
curl -X PATCH http://localhost:5000/api/tasks/<id>/complete
```

---

## Collaboration Model

This project was built by **Kartik** and **Akshit** using a deliberate learning workflow:

### Workflow

```
Step 1 — AI generates the base code
Step 2 — Both members read and understand the full architecture together
Step 3 — Both independently rebuild each feature from scratch (blind rebuild)
Step 4 — Compare each other's implementations
Step 5 — Discuss differences and merge the best approach
Step 6 — Rotate roles and repeat with the next feature
```

### Why This Works

Most developers who use AI-generated code don't actually learn from it — they just ship it. This project is different. The **blind rebuild system** forces both contributors to:

- Actually understand what the code does before rewriting it
- Discover what they *thought* they understood vs what they *actually* understand
- Develop opinions about design decisions rather than just accepting them
- Build the muscle memory of writing backend code from scratch

### Roles

Both contributors rotate between these roles:

| Role            | Responsibility                                      |
|-----------------|-----------------------------------------------------|
| Architect        | Designs structure, decides how components connect  |
| Implementer      | Writes the actual code for the feature             |
| Reviewer         | Compares implementations, gives feedback           |
| Documenter       | Writes inline comments and updates the README      |

Equal understanding is the goal — not just equal contribution.

---

## Learning Goals

By working through this project, both contributors aim to gain:

- **Backend architecture** — how to structure a real Node.js project cleanly
- **API design** — REST conventions, HTTP methods, status codes
- **Database interaction** — schemas, validation, queries, Mongoose patterns
- **Error handling** — centralized middleware, consistent error responses
- **Reverse engineering** — reading and rebuilding AI-generated systems
- **Collaborative development** — using GitHub (branches, PRs, reviews)
- **Environment management** — `.env`, `dotenv`, separating config from code

---

## License

MIT — free to use, learn from, and build upon.
