# Flask × MySQL Todo App

**English** | [日本語](README.ja.md)

A Todo app (CRUD) built with Flask, Flask-SQLAlchemy and MySQL, using the application factory pattern and database migrations.
Each task has a name and a URL.

| | Stack |
|---|---|
| Server | Python / Flask (application factory, Blueprint) |
| Database | MySQL (PyMySQL) / Flask-SQLAlchemy / Flask-Migrate (Alembic) |
| Views | Jinja2 templates |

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
config.py         Settings (read from environment variables)
extensions.py     SQLAlchemy instance
routes.py         Blueprint and routes
controllers/      Add, edit and delete logic
models/task.py    Task model
migrations/       Alembic migrations
templates/        Jinja2 templates
static/           CSS, JavaScript and Lottie animations
```

## Getting started

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install flask flask-sqlalchemy flask-migrate pymysql

export DATABASE_URL="mysql+pymysql://root:<password>@127.0.0.1:3306/flask_todolist"
export FLASK_APP=app:create_app
flask db upgrade           # create the tables
python app.py              # http://127.0.0.1:5000
```

`DATABASE_URL` defaults to `mysql+pymysql://root@127.0.0.1:3306/flask_todolist`.
Set `FLASK_SECRET_KEY` to keep sessions across restarts (a random key is used when it is unset).
