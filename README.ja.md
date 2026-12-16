# Flask × MySQL Todo App

[English](README.md) | **日本語**

Flask・Flask-SQLAlchemy・MySQL で、アプリケーションファクトリとマイグレーションを使って作った Todo アプリ(CRUD)です。
タスクごとに、名前と URL を持ちます。

| | 技術 |
|---|---|
| サーバー | Python / Flask(アプリケーションファクトリ・Blueprint) |
| データベース | MySQL(PyMySQL)/ Flask-SQLAlchemy / Flask-Migrate(Alembic) |
| ビュー | Jinja2 テンプレート |

## ルート

| メソッド | パス | 内容 |
|---|---|---|
| GET | `/` | タスクの一覧 |
| GET / POST | `/addtask` | タスクを追加 |
| GET / POST | `/edittask/<id>` | タスクを編集 |
| POST | `/deletetask/<id>` | タスクを削除 |

## 構成

```
app.py            アプリケーションファクトリ(create_app)
config.py         設定(環境変数・.env から読む)
.env.example      .env の見本
extensions.py     SQLAlchemy のインスタンス
routes.py         Blueprint とルート
controllers/      追加・編集・削除の処理
models/task.py    Task モデル
migrations/       Alembic のマイグレーション
templates/        Jinja2 テンプレート
static/           CSS・JavaScript・Lottieアニメーション
```

## 起動方法

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install flask flask-sqlalchemy flask-migrate pymysql python-dotenv

cp .env.example .env       # DATABASE_URL を自分の環境に合わせて書きかえる
flask db upgrade           # テーブルを作る
python app.py              # http://127.0.0.1:5000
```

先に MySQL で `flask_todolist` データベースを作っておいてください。
設定は `.env` から読みます。同じ名前の環境変数があるときは、環境変数を優先します。
`DATABASE_URL` は省略すると `mysql+pymysql://root@127.0.0.1:3306/flask_todolist` になります。
再起動してもセッションを保ちたい時は、`FLASK_SECRET_KEY` を設定してください(未設定ならランダムなキーを使います)。
