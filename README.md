# Student and Teacher Management

A student and teacher management application built with Node.js, Express, MongoDB, and Mongoose. The browser workspace and JSON API share the same backend.

## Separation of concerns

Each part of the application has a focused responsibility:

- `config/database.js` connects to MongoDB.
- `models/` defines and validates student and teacher records.
- `controllers/studentController.js` and `controllers/teacherController.js` handle their resource CRUD operations.
- `routes/` maps HTTP endpoints to controllers.
- `middleware/errorHandler.js` formats API errors consistently.
- `public/` contains the workspace interface.
- `app.js` configures Express, mounts routes, and starts the server.

## Requirements and startup

Install Node.js and MongoDB. Start the local MongoDB service, then in the project folder run:

```bash
npm install
npm start
```

The default connection is `mongodb://127.0.0.1:27017/StudentDB`, and the default web port is `3000`. Set `MONGO_URI` and `PORT` in a root `.env` file to override them. On startup, the terminal should show:

```text
MongoDB Connected Successfully
Server running on port 3000
```

Open `http://localhost:3000`. For development with automatic restarts, run `npm run dev`.

## Dashboard

The workspace opens on Students and provides a Teachers option. Both record views support add, search, edit, and delete actions. Departments are BSIT, BSOA, and BSHM. Students also have a year level from 1 to 4. Email addresses must be unique within each collection.

## API

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check application and database availability |
| GET, POST | `/students` | List or create students |
| GET, PUT, DELETE | `/students/:id` | Read, update, or delete a student |
| GET, POST | `/teachers` | List or create teachers |
| GET, PUT, DELETE | `/teachers/:id` | Read, update, or delete a teacher |

Example student body:

```json
{
  "name": "Juan Dela Cruz",
  "email": "juan@example.com",
  "course": "BSIT",
  "yearLevel": 2
}
```

Example teacher body:

```json
{
  "fullName": "Maria Santos",
  "email": "maria@example.com",
  "department": "BSOA"
}
```

## Project layout

```text
config/       MongoDB connection
controllers/  Student and teacher request handlers
middleware/   Central API error handling
models/       Mongoose schemas
public/       Browser workspace
routes/       REST API routes
app.js        Express setup and server startup
```
