from flask import Blueprint
from database import cursor

skills = Blueprint("skills", __name__)

@skills.route("/api/skills", methods=["GET"])
def get_skills():

    cursor.execute("SELECT skill_name FROM skills")

    rows = cursor.fetchall()

    return [row[0] for row in rows]