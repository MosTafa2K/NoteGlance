# NoteGlance 🖊

**NoteGlance** is a simple and lightweight project for creating and managing simple notes.


## Features ⚡

- Create, view, and manage notes
- API based on Django REST Framework
- Uses ModelViewSet for CRUD operations
- Simple and extensible structure
- Supports execution with virtualenv or uv

## Technologies Used ⚒
- Django REST Framework (for backend)
- React (for frontend)
- uv (for manage project and dependencies)


## Getting Started ✔
**There are two ways to run the backend:**

### 1) Running with uv (highly recommended)

First, ensure uv is installed.

From the project’s root directory, run the following command:
```bash
uv run src\backend\manage.py runserver
```

### 2) Running with Virtual Environment

1. Create a virtual environment:

```bash
python -m venv .venv
```

2. Activate it:
- Windows:
```bash
.venv\Scripts\activate
```

- Linux:
```bash
source .venv/bin/activate
```

### 3) Run the Django server:
```bash
python src/backend/manage.py runserver
```

## .env File Configuration ⚙
To run the project, you need to create a .env file in the backend directory with the following keys:

```bash
SECRET_KEY=your_secret_key
DEBUG=True
```


## API Structure
This project utilizes ModelViewSet, which automatically handles all CRUD operations:

- Create Note
- Read Note
- Update Note
- Delete Note

# License
This project is licensed under the MIT License.