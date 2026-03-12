# Todo List With Backend

Simple **MERN (MongoDB, Express, React, Node.js)** todo list application with a lightweight REST API and a React frontend.

## Features

- Add todo items
- Edit existing todos
- Delete todo items
- Store data in MongoDB
- Simple REST API
- React frontend connected with backend

## Tech Stack

- **Frontend:** React (Create React App)
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Tools:** Nodemon, dotenv, CORS

## Project Structure

```
project-root
│
├── frontend/    # React application
├── backend/     # Express API + MongoDB connection
└── README.md
```

## Prerequisites

Before running this project make sure you have:

- Node.js (16+ recommended)
- npm
- MongoDB connection string

---

# Setup

## 1️⃣ Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside **backend/**:

```env
CONNECTING_STRING=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run watch
```

The backend server will run on:

```
http://localhost:5000
```

---

## 2️⃣ Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will run on:

```
http://localhost:3000
```

---

## API Endpoints

### Create First Todo

```
POST /addFirstItem
```

Body example:

```json
{
  "item": "Buy milk"
}
```

---

### Add New Items

```
PUT /addNewItems/:id
```

Body example:

```json
{
  "item": "Walk the dog"
}
```

---

### Edit Todo Item

```
PUT /editListItems/:id/:itemIndex
```

Body example:

```json
{
  "value": "Updated text"
}
```

---

### Delete Todo Item

```
DELETE /deleteListItem/:id/:itemIndex
```

---

### Get All Todo Items

```
GET /getListItems
```

---

## Notes

- CORS is configured to allow requests from `http://localhost:3000`.
- The project uses a MongoDB database named **TodoList_Backend**.
- Do not commit real credentials to GitHub.
- Always store secrets inside the `.env` file.

---

## License

ISC