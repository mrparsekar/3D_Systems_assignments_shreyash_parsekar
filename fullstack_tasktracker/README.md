# Task Tracker Application

A full-stack task management application built with React, Node.js, Express, and MySQL.

## Features

- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- 🔍 **Filtering**: Filter tasks by status and priority
- 🔎 **Search**: Search tasks by title
- 📊 **Sorting**: Sort by created date, due date, or priority (ascending/descending)
- 📄 **Pagination**: Navigate through tasks with page controls
- 📥 **CSV Export**: Export all or filtered tasks to CSV file
- 📱 **Responsive Design**: Mobile-friendly UI with adaptive layouts

## Tech Stack

### Frontend
- React 18
- Vite
- Axios
- Custom CSS

### Backend
- Node.js
- Express.js
- MySQL2
- Express Validator
- CORS

### Database
- MySQL 8.0+

## Project Structure

```
fullstack_tasktracker/
├── backend/
│   ├── routes/
│   │   └── tasks.js          # Task API routes
│   ├── app.js                # Express app configuration
│   ├── server.js             # Server entry point
│   ├── db.js                 # MySQL connection pool
│   ├── package.json
│   └── .env                  # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Tasklist.jsx
│   │   │   ├── TaskFormModal.jsx
│   │   │   └── Pagination.jsx
│   │   ├── styles/
│   │   │   ├── navbar.css
│   │   │   ├── tasklist.css
│   │   │   ├── taskformmodel.css
│   │   │   └── pagination.css
│   │   ├── api.js            # API configuration
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── tasktracker.sql           # Database dump
└── README.md
```

## Database Schema

### `tasks` Table

| Column      | Type                         | Description                    |
|-------------|------------------------------|--------------------------------|
| id          | INT (Primary Key)            | Auto-increment task ID         |
| title       | VARCHAR(200)                 | Task title (required)          |
| description | TEXT                         | Task description (optional)    |
| status      | ENUM('Pending','Done')       | Task status (default: Pending) |
| priority    | ENUM('Low','Medium','High')  | Task priority (default: Low)   |
| due_date    | DATE                         | Task due date (optional)       |
| created_at  | TIMESTAMP                    | Auto-generated timestamp       |

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Database Setup

```bash
# Create database and import schema
mysql -u root -p < tasktracker.sql

# Or manually create database
mysql -u root -p
CREATE DATABASE tasktracker;
USE tasktracker;
SOURCE tasktracker.sql;
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tasktracker
DB_PORT=3306
EOL

# Start backend server
npm start
# or for development with auto-restart
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
cat > .env << EOL
VITE_API_URL=http://localhost:5000/api
EOL

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173` or `http://localhost:5174`

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint      | Description                    | Query Parameters                                    |
|--------|---------------|--------------------------------|-----------------------------------------------------|
| GET    | /tasks        | Get all tasks with pagination  | page, limit, status, priority, search, sortBy, order |
| GET    | /tasks/:id    | Get single task by ID          | -                                                   |
| POST   | /tasks        | Create new task                | Body: {title, description, status, priority, due_date} |
| PUT    | /tasks/:id    | Update task                    | Body: {title, description, status, priority, due_date} |
| DELETE | /tasks/:id    | Delete task                    | -                                                   |

### Query Parameters Example

```
GET /api/tasks?page=1&limit=10&status=Pending&priority=High&sortBy=due_date&order=asc&search=meeting
```

## Usage

### Creating a Task

1. Click the **"Add Task"** button
2. Fill in the form:
   - Title (required)
   - Description (optional)
   - Priority: Low, Medium, or High
   - Status: Pending or Done
   - Due Date (optional)
3. Click **"Create"**

### Filtering Tasks

- Use the dropdown filters for **Status** and **Priority**
- Use the search box to find tasks by title
- Click **"Apply"** to apply filters
- Click **"Reset"** to clear all filters

### Sorting Tasks

- Select sort field: Created Date, Due Date, or Priority
- Select sort order: Ascending or Descending
- Click **"Apply"**

### Editing a Task

1. Click the **"Edit"** button on any task
2. Modify the fields
3. Click **"Update"**

### Deleting a Task

1. Click the **"Delete"** button
2. Confirm deletion in the dialog

### Exporting to CSV

1. Apply filters (optional) to export specific tasks
2. Click **"Export CSV"** button
3. File will download automatically with all filtered tasks

## Environment Variables

### Backend (.env)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tasktracker
DB_PORT=3306
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## Development Scripts

### Backend

```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-restart)
```

### Frontend

```bash
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Responsive Design Breakpoints

- **Mobile**: < 768px (single column, stacked layout)
- **Tablet**: 768px - 1024px (2-column layout)
- **Desktop**: > 1024px (full table view)

## Features Demonstration

### Task Fields
- **Title**: Short task name (required)
- **Description**: Detailed task information
- **Status**: Pending → Done toggle
- **Priority**: Low, Medium, High
- **Due Date**: Optional deadline
- **Created At**: Auto-generated timestamp

### Filtering Capabilities
- Filter by Status (Pending/Done)
- Filter by Priority (Low/Medium/High)
- Search by title keyword

### Sorting Options
- Sort by Created Date
- Sort by Due Date  
- Sort by Priority
- Toggle Ascending/Descending order

### Pagination
- Navigate: First, Previous, Next, Last
- Shows current page and total pages
- Displays total task count

## Troubleshooting

### Backend won't start
- Check MySQL is running: `mysql -u root -p`
- Verify database exists: `SHOW DATABASES;`
- Check .env file has correct credentials
- Ensure port 5000 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check CORS is enabled in backend
- Verify API_URL in frontend .env file
- Check browser console for errors

### Database connection errors
- Verify MySQL service is running
- Check database credentials in .env
- Ensure tasktracker database exists
- Check firewall isn't blocking MySQL port

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Assignment Requirements Checklist

- ✅ Frontend (React) with Add, List, Update, Delete tasks
- ✅ All required fields: title, description, status, priority, due_date
- ✅ Backend REST APIs: GET, POST, PUT, DELETE with validation
- ✅ MySQL database with proper schema
- ✅ Sorting functionality
- ✅ Filtering capabilities
- ✅ Pagination implementation
- ✅ Responsive layout
- ✅ CSV export with download

## Author

**Shreyash Parsekar**  
MCA 2024-26,   
3D Systems Assignment

## License

This project is created for educational purposes as part of the 3D Systems placement assignment.
