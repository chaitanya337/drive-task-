# TaskMaster Pro - Django Task Management Application

A beautiful, modern task management web application built with Django featuring a stunning UI/UX and full CRUD operations.

## ✨ Features

- **Beautiful Modern UI/UX**: Gradient backgrounds, smooth animations, and responsive design
- **Full CRUD Operations**: Create, Read, Update, and Delete tasks with individual screens
- **Task Management**:
  - Task title and description
  - Priority levels (Low, Medium, High, Urgent)
  - Status tracking (To Do, In Progress, Completed, Cancelled)
  - Due dates
  - Creation and update timestamps
- **Advanced Features**:
  - Search functionality
  - Filter by status and priority
  - Statistics dashboard
  - Quick complete action
  - Responsive design for all devices
- **User Experience**:
  - Smooth animations and transitions
  - Color-coded priority and status badges
  - Auto-dismissing success messages
  - Form validation
  - Empty state handling

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- MySQL Server (installed and running)
- MySQL database named `taskmanager_db`

### Step 1: Create MySQL Database

First, create the database in MySQL:

```sql
CREATE DATABASE taskmanager_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or if you prefer using MySQL command line:

```bash
mysql -u root -p
# Enter password: Chaitu@123
# Then run: CREATE DATABASE taskmanager_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
# Exit: exit;
```

### Step 2: Set up Virtual Environment (Recommended)

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

**Note**: If you encounter issues installing `mysqlclient`, you may need to install MySQL development headers first:
- **Windows**: Download and install MySQL Connector from [MySQL website](https://dev.mysql.com/downloads/connector/python/)
- **Linux**: `sudo apt-get install python3-dev default-libmysqlclient-dev build-essential`
- **macOS**: `brew install mysql`

### Step 4: Database Setup

```bash
# Create database tables
python manage.py makemigrations
python manage.py migrate
```

### Step 5: Create Admin User (Optional)

```bash
python manage.py createsuperuser
```
Follow the prompts to create an admin account.

### Step 6: Run the Development Server

```bash
python manage.py runserver
```

The application will be available at: **http://127.0.0.1:8000/**

Admin panel available at: **http://127.0.0.1:8000/admin/**

## 📁 Project Structure

```
web/
├── manage.py                 # Django management script
├── requirements.txt          # Python dependencies
├── db.sqlite3               # SQLite database (created after migration)
│
├── taskproject/             # Main project folder
│   ├── __init__.py
│   ├── settings.py          # Project settings
│   ├── urls.py              # Main URL configuration
│   ├── wsgi.py              # WSGI configuration
│   └── asgi.py              # ASGI configuration
│
├── tasks/                   # Tasks app
│   ├── __init__.py
│   ├── models.py            # Task model
│   ├── views.py             # CRUD views
│   ├── urls.py              # App URL patterns
│   ├── admin.py             # Admin configuration
│   └── apps.py              # App configuration
│
├── templates/               # HTML templates
│   ├── base.html            # Base template
│   └── tasks/
│       ├── task_list.html   # List/Dashboard view
│       ├── task_detail.html # Detail view
│       ├── task_create.html # Create form
│       ├── task_update.html # Update form
│       └── task_delete.html # Delete confirmation
│
└── static/                  # Static files
    ├── css/
    │   └── style.css        # Main stylesheet
    └── js/
        └── main.js          # JavaScript functionality
```

## 🎨 Features Overview

### Dashboard (Task List)
- Statistics cards showing total, to-do, in-progress, and completed tasks
- Search bar for finding tasks by title or description
- Filter dropdown for status and priority
- Grid layout with task cards
- Quick actions: View, Edit, Complete, Delete

### Task Detail
- Full task information display
- Color-coded priority and status badges
- Creation, update, and completion timestamps
- Quick action buttons

### Create Task
- Form with title (required), description, priority, status, and due date
- Real-time form validation
- Clean, modern form design

### Update Task
- Pre-filled form with existing task data
- Same fields as create form
- Preserves task history

### Delete Task
- Confirmation screen with warning
- Prevents accidental deletions
- Returns to task list after deletion

## 🎯 Usage

### Creating a Task
1. Click "New Task" in the navigation
2. Fill in the task details
3. Click "Create Task"

### Viewing Tasks
- Dashboard shows all tasks in a grid layout
- Click on task title or view icon to see details

### Updating a Task
1. Click the edit icon on a task card or "Edit" on detail page
2. Modify the fields as needed
3. Click "Update Task"

### Completing a Task
- Click the checkmark icon on a task card
- Or click "Mark Complete" on the detail page

### Deleting a Task
1. Click the trash icon on a task card or "Delete" on detail page
2. Confirm the deletion

### Filtering and Search
- Use the search bar to find tasks by title/description
- Use dropdown filters for status and priority
- Click "Clear" to reset filters

