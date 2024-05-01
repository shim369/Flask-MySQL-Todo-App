from flask import Flask
from config import Config
from extensions import db
from controllers.main_controller import main
from flask_migrate import Migrate

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    register_resources(app)
    register_extensions(app)
    return app

def register_extensions(app):
    db.init_app(app)
    migrate = Migrate(app, db)

def register_resources(app):
    app.register_blueprint(main, url_prefix='/')

if __name__ == "__main__":
    app = create_app()
    app.secret_key = "change-me"
    app.run('127.0.0.1', 5000, debug=True)
