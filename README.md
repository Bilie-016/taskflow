# TaskFlow – Full-Stack Task Management Application

TaskFlow is a full-stack task management application designed to help users organise, track and manage their daily tasks.

The application allows users to create, update, search, filter and delete tasks while monitoring their progress through an interactive dashboard. It also tracks overdue tasks and provides a visual overview of task activity.

## Features

- **Task Management:** Create, view, update and delete tasks.
- **Task Priorities:** Assign Low, Medium or High priority levels.
- **Task Status Tracking:** Organise tasks into To Do, In Progress and Completed.
- **Due Dates:** Assign deadlines to tasks.
- **Overdue Tracking:** Automatically identify tasks that have passed their due dates.
- **Search Functionality:** Search tasks by title or description.
- **Task Filtering:** Filter tasks by status or overdue status.
- **Dashboard Statistics:** View total, pending, completed and overdue task counts.
- **Data Persistence:** Store task information in PostgreSQL so tasks remain available after refreshing the application.
- **Responsive Interface:** Dashboard layout adapts to different screen sizes.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| JavaScript | Application logic |
| Vite | Frontend development and build tooling |
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL | Relational database |
| pg | PostgreSQL client for Node.js |
| Git & GitHub | Version control and source code management |

## Application Architecture

TaskFlow follows a client-server architecture.

```text
+---------------------------+
|       React Frontend      |
|       (Vite + JS)         |
+-------------+-------------+
              |
              | HTTP / JSON
              |
+-------------v-------------+
|      Express REST API     |
|         (Node.js)         |
+-------------+-------------+
              |
              | SQL Queries
              |
+-------------v-------------+
|        PostgreSQL         |
|          Database         |
+---------------------------+
```

The React frontend communicates with the Express backend through HTTP requests. The backend processes requests and interacts with PostgreSQL to store and retrieve task information.

## Project Structure

```text
taskflow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── TaskCard.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── tasks.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

## Screenshots

### TaskFlow Dashboard
![TaskFlow Dashboard](./screenshots/Dashboard.png)

### Task List
![Task List](./screenshots/All_Tasks.png)

### Overdue Task Tracking
![Overdue Task Tracking](./screenshots/Filter_By_Overdue.png)

### TaskFlow Update Status
![TaskFlow Update Status](./screenshots/Status_Dropdown.png)

### Task Filtering
![Task Filter By Search Bar](./screenshots/Search_Function_For_Filtering.png)

### Task Filtering
![Task Filter By Status Completed](./screenshots/Filter_By_Completed.png)

### Task Filtering
![Task Filter By Status In Progress](./screenshots/Filter_By_InProgress.png)

### Task Filtering
![Task Filter By Status Overdue](./screenshots/Filter_By_Overdue.png)

### Task Filtering
![Task Filter By Status To do](./screenshots/Filter_By_ToDo.png)

### TaskFlow Create Task
![TaskFlow Create Task](./screenshots/After_Clicking_Create_Task_Button.png)

### TaskFlow Create New Task
![TaskFlow Create New Task](./screenshots/Creating_New_Task.png)


### New Task Added And Stats Updated
![New Task Added And Stats Updated](./screenshots/Task_Added_And_Stats_Updated.png)

### Mark Task Completed
![Mark Task Completed](./screenshots/Mark_OrderFromTemu_Completed_And_Stats_Updated.png)

## Getting Started

Follow these instructions to run TaskFlow locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Bilie-016/taskflow.git
cd taskflow
```

### 2. Set up the PostgreSQL database

Create a database named `taskflow`.

Connect to the database and execute:

```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority VARCHAR(10) NOT NULL DEFAULT 'Medium'
        CHECK (priority IN ('Low', 'Medium', 'High')),
    status VARCHAR(20) NOT NULL DEFAULT 'To Do'
        CHECK (status IN ('To Do', 'In Progress', 'Completed')),
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=taskflow
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
PORT=5000
```

Replace the database password with your own PostgreSQL password.

### 4. Start the backend

While inside the `server` directory, run:

```bash
npm run dev
```

The API should be available at:

`http://localhost:5000`

### 5. Start the frontend

Open a second terminal and navigate to the client directory from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Future Improvements

The following features are planned for future development:

- User registration and authentication.
- Secure password hashing and JWT-based authentication.
- User-specific task management and authorization.
- Docker containerization using Docker Compose.
- Automated backend and frontend testing.
- Cloud deployment.

## What I Learned

Building TaskFlow provided practical experience in:

- Developing a full-stack application using React and Node.js.
- Designing and implementing RESTful APIs.
- Connecting a backend application to a PostgreSQL database.
- Performing CRUD operations using SQL queries.
- Managing frontend state and asynchronous API requests.
- Implementing search, filtering and dynamic dashboard statistics.
- Using Git and GitHub to manage application development.

## Author

Developed as a personal full-stack software development project.

**GitHub:** [Bilie-016](https://github.com/Bilie-016)

**Repository:** [TaskFlow](https://github.com/Bilie-016/taskflow)
