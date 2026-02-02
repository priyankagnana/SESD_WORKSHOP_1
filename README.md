# 📦 SESD Workshop — OOP CRUD Backend API

A full-featured backend CRUD API built using **Node.js, Express, TypeScript, and MongoDB**, following a clean **OOP layered architecture**:

Controller → Service → Repository → Model

This project was developed as part of the SESD Workshop Assignment and demonstrates scalable backend design patterns with advanced CRUD features.

---

# 🚀 Features

- Full CRUD operations (Create, Read, Update, Delete)
- OOP class-based architecture
- Layered design: Controller → Service → Repository
- MongoDB Atlas database integration
- Input validation
- Clean error handling
- Search functionality
- Filtering support
- Sorting support
- Pagination support
- Environment variable configuration
- Modular folder structure

---

# 🧠 Architecture

Request Flow:

Routes → Controller → Service → Repository → MongoDB Model

Controller:
- Handles HTTP request/response
- Calls service layer
- No database logic

Service:
- Business logic
- Validation rules
- Search/filter/sort/pagination logic

Repository:
- Database queries only
- Encapsulates Mongoose operations

Model:
- MongoDB schema definition

---

# 📁 Project Structure

src/
  controller/
    todo.controller.ts
  service/
    todo_service.ts
  repositories/
    task.repository.ts
  routes/
    task.routes.ts
  schema/
    todo.schema.ts
  utils/
    route.interface.ts
    todo.interface.ts
  app.ts
  server.ts

---

# 🛠 Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- dotenv

---

# ⚙️ Setup Instructions

1. Clone the repository

git clone <your-repo-link>

2. Install dependencies

npm install

3. Create .env file in project root

MONGO_URI=your_mongodb_connection_string

4. Start server

npx ts-node src/server.ts

Server runs at:

http://localhost:4000

---

# 📬 API Endpoints

Create Task  
POST /tasks

Get All Tasks  
GET /tasks

Get Single Task  
GET /tasks/:id

Update Task  
PUT /tasks/:id

Delete Task  
DELETE /tasks/:id

---

# 🔍 Query Features

Search by title:

GET /tasks?search=keyword

Filter by category:

GET /tasks?category=college

Filter by status:

GET /tasks?status=true

Sorting:

GET /tasks?sort=priority  
GET /tasks?sort=-createdAt

Pagination:

GET /tasks?page=1&limit=5

---

# ✅ Validation Examples

- Title must be at least 3 characters
- Category required
- Priority must be low / medium / high
- Invalid inputs return 400 errors

---

# 🧪 Testing

You can test endpoints using:

- Thunder Client (VS Code)
- Postman
- curl commands

Example create request body:

{
  "title": "SESD submission",
  "category": "college",
  "priority": "high",
  "status": false
}

---

# 🎯 Assignment Requirements Covered

- CRUD backend
- OOP implementation
- Controller-Service-Repository pattern
- Validation and error handling
- Search, filter, sorting
- Pagination
- MongoDB integration
- Clean project structure

---

# 👩‍💻 Author

Developed for SESD Workshop Backend Assignment.
