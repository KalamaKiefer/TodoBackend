# **Todo App Backend**

This is the backend for the Todo List application built with **Express.js**, **Prisma**, **MySQL**, and **TypeScript**. It provides a REST API for managing tasks: create, read, update, and delete.

---

## **Features**

- CRUD API endpoints for tasks:

  - `GET /tasks` – Fetch all tasks
  - `GET /tasks/:id` – Fetch a single task by ID
  - `POST /tasks` – Create a new task
  - `PUT /tasks/:id` – Update a task
  - `DELETE /tasks/:id` – Delete a task

- Tasks include: `id`, `title`, `color`, `completed`, `createdAt`, `updatedAt`
- Uses **Prisma ORM** for database access
- Written in **TypeScript** for type safety

---

## **Prerequisites**

- Node.js v18+
- npm or yarn
- MySQL installed locally or hosted (e.g., Docker, local installation)

---

## **Local MySQL Setup (Mac / Windows / Linux)**

### **1. Install MySQL**

- **Mac:** Using Homebrew:

```bash
brew install mysql
brew services start mysql
```

- **Windows:** Download MySQL installer from [mysql.com](https://dev.mysql.com/downloads/installer/) and follow instructions.
- **Linux:** Use your package manager, e.g., `sudo apt install mysql-server`.

---

### **2. Secure MySQL & set password**

```bash
mysql_secure_installation
```

Follow prompts to set a root password and secure your installation.

---

### **3. Log in and create database**

```bash
mysql -u root -p
```

Enter your password, then create a database:

```sql
CREATE DATABASE todo_db;
```

You now have a database ready for Prisma.

---

## **Setup Backend**

### **1. Clone the repository**

```bash
git clone <backend-repo-url>
cd todo-backend
```

### **2. Install dependencies**

```bash
npm install
# or
yarn install
```

### **3. Configure environment variables**

Create a `.env` file in the root:

```
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/todo_db"
PORT=4000
```

- Replace `USER` and `PASSWORD` with your MySQL credentials
- `todo_db` is the database you created
- `PORT` can be changed if needed

---

### **4. Initialize Prisma**

- Generate Prisma client:

```bash
npm run prisma:generate
```

- Run database migrations:

```bash
npm run prisma:migrate
```

> This will create the `Task` table in your MySQL database.

---

### **5. Run the server**

- Development with auto-reload:

```bash
npm run dev
```

- Production:

```bash
npm run build
npm start
```

The API will be available at:

```
http://localhost:4000
```

---

## **API Endpoints**

| Method | Endpoint    | Description             |
| ------ | ----------- | ----------------------- |
| GET    | /tasks      | Get all tasks           |
| GET    | /tasks/\:id | Get a single task by ID |
| POST   | /tasks      | Create a new task       |
| PUT    | /tasks/\:id | Update an existing task |
| DELETE | /tasks/\:id | Delete a task           |

**Example JSON for creating/updating a task:**

```json
{
  "title": "Buy groceries",
  "color": "red",
  "completed": false
}
```

---

## **Notes**

- Make sure your frontend fetch URLs match the backend port (`http://localhost:4000`).
- Prisma migrations are tracked, so you can modify your schema and re-run `prisma migrate dev` to update the database.
- Use `ts-node` or `nodemon` for smooth TypeScript development.

---
