# Note-Taking Application

This is a full-stack note-taking application built with a Django REST Framework backend and a React frontend.

## Features

- User registration and authentication with JSON Web Tokens (JWT).
- Create, read, update, and delete (CRUD) operations for notes.
- A secure API that ensures users can only access their own notes.
- A responsive and user-friendly interface built with React.

## Technologies Used

### Backend

- Django
- Django REST Framework
- PostgreSQL

### Frontend

- React
- JavaScript (ES6+)
- CSS3

## Demo

![GIF of the application's functionality](placeholder.gif)

## Project Structure

- `frontend/`: Contains the React frontend application.
- `myproject/`: Contains the main Django project settings.
- `api/`: Contains the Django app for the note-taking API.
- `manage.py`: Django's command-line utility for administrative tasks.
- `requirements.txt`: A file listing the Python dependencies for the backend.
- `.env.example`: An example file for the required environment variables.
- `DEPLOYMENT.md`: Instructions for deploying the application.

## Getting Started

To get the application up and running, you will need to set up both the backend and the frontend.

### Backend Setup

1.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate
    ```
2.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
3.  **Create a `.env` file:**
    -   Copy the `.env.example` file to a new file named `.env`.
    -   Update the `.env` file with your database credentials and a secret key.
4.  **Apply database migrations:**
    ```bash
    python manage.py makemigrations
    python manage.py migrate
    ```
5.  **Run the backend server:**
    ```bash
    python manage.py runserver
    ```

### Database Setup

This project uses PostgreSQL as the database. To get it running locally, you'll need to create a new database and a user with access to it.

1.  **Install PostgreSQL:**
    -   Follow the instructions for your operating system to install PostgreSQL.
2.  **Create a database and user:**
    -   Open the PostgreSQL interactive terminal (`psql`).
    -   Run the following SQL commands to create a new database and user:
        ```sql
        CREATE DATABASE notetaking_db;
        CREATE USER notetaking_user WITH PASSWORD 'your_password';
        ALTER ROLE notetaking_user SET client_encoding TO 'utf8';
        ALTER ROLE notetaking_user SET default_transaction_isolation TO 'read committed';
        ALTER ROLE notetaking_user SET timezone TO 'UTC';
        GRANT ALL PRIVILEGES ON DATABASE notetaking_db TO notetaking_user;
        ```
    -   Replace `'your_password'` with a secure password.
3.  **Update the `.env` file:**
    -   Make sure your `.env` file has the correct database credentials:
        ```
        DB_NAME=notetaking_db
        DB_USER=notetaking_user
        DB_PASSWORD=your_password
        DB_HOST=localhost
        DB_PORT=5432
        ```

### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the frontend development server:**
    ```bash
    npm start
    ```

## API Documentation

The backend provides a RESTful API for managing notes.

### User Registration

-   **Endpoint:** `/api/register/`
-   **Method:** `POST`
-   **Description:** Creates a new user.
-   **Request Body:**
    ```json
    {
      "username": "your_username",
      "password": "your_password"
    }
    ```
-   **Response:**
    ```json
    {
      "id": 1,
      "username": "your_username"
    }
    ```

### Notes

-   **Endpoint:** `/api/notes/`
-   **Methods:**
    -   `GET`: Retrieve a list of the authenticated user's notes.
    -   `POST`: Create a new note.
-   **Authentication:** Required (JSON Web Token)
-   **Request Body (`POST`):**
    ```json
    {
      "title": "My Note Title",
      "content": "This is the content of my note."
    }
    ```
-   **Response (`GET`):**
    ```json
    [
      {
        "id": 1,
        "title": "My Note Title",
        "content": "This is the content of my note.",
        "created_at": "2023-10-27T12:00:00Z",
        "owner": 1
      }
    ]
    ```

## Loading Sample Data

To make testing and development easier, you can load some sample data into the database.

1.  **Create a superuser:**
    ```bash
    python manage.py createsuperuser
    ```
2.  **Load the sample data:**
    ```bash
    python manage.py loaddata sample_data.json
    ```
    -   This will load a few sample notes into the database, all owned by the user with `id=1`.

## Testing

This project includes tests for both the backend and the frontend.

### Backend Tests

To run the backend tests, run the following command from the root of the project:

```bash
python manage.py test
```

### Frontend Tests

To run the frontend tests, navigate to the `frontend` directory and run the following command:

```bash
npm test
```
