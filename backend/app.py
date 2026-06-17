from flask import Flask
from flask_cors import CORS

# Import all blueprints
from routes.profile import profile
from routes.skills import skills
from routes.projects import projects
from routes.experience import experience
from routes.contact import contact
from routes.stats import stats

# Create Flask app
app = Flask(__name__)

# Enable CORS
CORS(app)

# Register all blueprints
app.register_blueprint(profile)
app.register_blueprint(skills)
app.register_blueprint(projects)
app.register_blueprint(experience)
app.register_blueprint(contact)
app.register_blueprint(stats)

# Home Route
@app.route("/api")
def home():
    return {
        "message": "Portfolio Backend Running Successfully",
        "status": "success"
    }

# Run the application
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)