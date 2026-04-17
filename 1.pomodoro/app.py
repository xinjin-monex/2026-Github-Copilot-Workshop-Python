from flask import Flask, render_template
from config import Config


def create_app(config_object=None):
    app = Flask(__name__, template_folder='templates', static_folder='static')
    app.config.from_object(config_object or Config)

    @app.route('/')
    def index():
        return render_template('index.html')

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)
