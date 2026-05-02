from dotenv import load_dotenv
load_dotenv()
from routes.voice_routes import voice_bp

from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})


# register routes
app.register_blueprint(voice_bp, url_prefix="/api")
@app.route("/")
def home():
    return "Backend is running successfully!"


if __name__ == "__main__":
    print("Starting Flask server...")
    app.run(debug=True, port=5000)

from flask_cors import CORS
CORS(app)