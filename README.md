# Flask × MySQL Todo App

**English** | [日本語](README.ja.md)

A Todo app (CRUD) built with Flask, Flask-SQLAlchemy and MySQL, using the application factory pattern and database migrations.
Each task has a name and a URL.

| | Stack |
|---|---|
| Server | Python / Flask (application factory, Blueprint) |
| Database | MySQL (PyMySQL) / Flask-SQLAlchemy / Flask-Migrate (Alembic) |
| Views | Jinja2 templates |

## Screenshots

| Task list | Add a task |
|---|---|
| ![Task list page](docs/images/list.png) | ![Add task page](docs/images/add.png) |

## Routes

| Method | Path | Description |
|---|---|---|
| GET | `/` | Task list |
| GET / POST | `/addtask` | Add a task |
| GET / POST | `/edittask/<id>` | Edit a task |
| POST | `/deletetask/<id>` | Delete a task |

## Structure

```
app.py            Application factory (create_app)
config.py         Settings (read from environment variables and .env)
.env.example      Sample .env
extensions.py     SQLAlchemy instance
routes.py         Blueprint and routes
controllers/      Add, edit and delete logic
models/task.py    Task model
migrations/       Alembic migrations
templates/        Jinja2 templates
static/           CSS, JavaScript and Lottie animations
docs/images/      Screenshots for the README
```

## Getting started

### 1. Prepare the database

Connect to MySQL as an administrative user such as `root`, then create a database and a user for the app.
Replace `your_password` with a password of your own.

```sql
CREATE DATABASE flask_todolist CHARACTER SET utf8mb4;
CREATE USER 'flask_todo'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL ON flask_todolist.* TO 'flask_todo'@'localhost';
```

If you get `ERROR 1819`, the password does not meet the MySQL password policy. The default policy requires at least 8 characters, including an uppercase letter, a lowercase letter, a digit and a symbol.

### 2. Run the app

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install flask flask-sqlalchemy flask-migrate pymysql python-dotenv

cp .env.example .env       # replace your_password with the one from step 1
flask db upgrade           # create the tables
python app.py              # http://127.0.0.1:5000
```

If the password contains symbols such as `@` or `/`, URL-encode them in `DATABASE_URL` (for example, `@` becomes `%40`).
Settings are read from `.env`; environment variables of the same name take precedence.
`DATABASE_URL` defaults to `mysql+pymysql://root@127.0.0.1:3306/flask_todolist`.
Set `FLASK_SECRET_KEY` to keep sessions across restarts (a random key is used when it is unset).
