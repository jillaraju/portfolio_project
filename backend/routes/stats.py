from flask import Blueprint
from database import cursor

stats = Blueprint("stats", __name__)

@stats.route("/api/stats", methods=["GET"])
def get_stats():

    # Count projects
    cursor.execute("SELECT COUNT(*) FROM projects")
    projects = cursor.fetchone()[0]

    # Count skills
    cursor.execute("SELECT COUNT(*) FROM skills")
    skills = cursor.fetchone()[0]

    return {
        "experience": "2+",
        "projects": projects,
        "aws_services": skills,
        "cost_optimization": "40%"
    }