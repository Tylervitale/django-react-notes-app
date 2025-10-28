# Production Deployment Guide

This guide provides step-by-step instructions for deploying the Django note-taking API to a production environment on a typical Linux server (e.g., Ubuntu).

## Prerequisites

- A server running a Linux distribution (e.g., Ubuntu 20.04 or later).
- `git`, `python3`, `python3-pip`, and `python3-venv` installed.
- PostgreSQL installed and running.
- Nginx installed and running.
- You have cloned this repository to your server.

---

### Step 1: Initial Server Setup

1.  **Clone the Repository**
    ```bash
    git clone <your-repository-url>
    cd <your-repository-name>
    ```

2.  **Create a Python Virtual Environment**
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install Dependencies**
    ```bash
    pip install --upgrade pip
    pip install -r requirements.txt
    ```

---

### Step 2: Environment Configuration

1.  **Create an `.env` file** by copying the example template:
    ```bash
    cp .env.example .env
    ```

2.  **Edit the `.env` file** with your production settings:
    ```bash
    nano .env
    ```
    - **DJANGO_SECRET_KEY**: Generate a new, strong secret key. You can use the `get_random_secret_key()` utility for this.
    - **DB_NAME**: The name of your PostgreSQL database.
    - **DB_USER**: The PostgreSQL user.
    - **DB_PASSWORD**: The user's password.
    - **DB_HOST**: `localhost` if the database is on the same server.
    - **DB_PORT**: `5432` is the default.

---

### Step 3: Database Setup

1.  **Create the PostgreSQL Database and User**
    Log in to the PostgreSQL shell:
    ```bash
    sudo -u postgres psql
    ```
    And run the following commands, replacing placeholders with your actual credentials from the `.env` file:
    ```sql
    CREATE DATABASE your_db_name;
    CREATE USER your_db_user WITH PASSWORD 'your_db_password';
    ALTER ROLE your_db_user SET client_encoding TO 'utf8';
    ALTER ROLE your_db_user SET default_transaction_isolation TO 'read committed';
    ALTER ROLE your_db_user SET timezone TO 'UTC';
    GRANT ALL PRIVILEGES ON DATABASE your_db_name TO your_db_user;
    \q
    ```

2.  **Apply Django Migrations**
    Run the migrations to create the database schema:
    ```bash
    python manage.py migrate
    ```

---

### Step 4: Running the Application with Gunicorn

1.  **Test Gunicorn Manually**
    You can start the Gunicorn server to test that the application is running correctly.
    ```bash
    gunicorn --bind 0.0.0.0:8000 myproject.wsgi
    ```
    This will start the server on port 8000. You can stop it with `Ctrl+C`.

2.  **Create a Gunicorn Systemd Service File (Recommended)**
    To ensure Gunicorn runs in the background and starts on boot, create a systemd service file:
    ```bash
    sudo nano /etc/systemd/system/gunicorn.service
    ```
    Paste the following configuration, replacing `<your-user>` and `<your-project-path>`:
    ```ini
    [Unit]
    Description=gunicorn daemon
    After=network.target

    [Service]
    User=<your-user>
    Group=www-data
    WorkingDirectory=<your-project-path>
    ExecStart=<your-project-path>/venv/bin/gunicorn --access-logfile - --workers 3 --bind unix:/run/gunicorn.sock myproject.wsgi:application

    [Install]
    WantedBy=multi-user.target
    ```

3.  **Start and Enable the Gunicorn Service**
    ```bash
    sudo systemctl start gunicorn
    sudo systemctl enable gunicorn
    ```

---

### Step 5: Configuring Nginx as a Reverse Proxy

1.  **Create an Nginx Server Block**
    Create a new Nginx configuration file:
    ```bash
    sudo nano /etc/nginx/sites-available/myproject
    ```
    Paste the following, replacing `yourdomain.com` with your actual domain:
    ```nginx
    server {
        listen 80;
        server_name yourdomain.com www.yourdomain.com;

        location = /favicon.ico { access_log off; log_not_found off; }
        location /static/ {
            root /path/to/your/project;
        }

        location / {
            include proxy_params;
            proxy_pass http://unix:/run/gunicorn.sock;
        }
    }
    ```

2.  **Enable the Nginx Configuration**
    Create a symbolic link to the `sites-enabled` directory:
    ```bash
    sudo ln -s /etc/nginx/sites-available/myproject /etc/nginx/sites-enabled
    ```

3.  **Restart Nginx**
    Test the configuration and restart Nginx:
    ```bash
    sudo nginx -t
    sudo systemctl restart nginx
    ```

Your API should now be live at `http://yourdomain.com`.
