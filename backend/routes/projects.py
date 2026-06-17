from flask import Blueprint
from database import cursor

projects = Blueprint("projects", __name__)

@projects.route("/api/projects", methods=["GET"])
def get_projects():

    cursor.execute("""
        SELECT
            title,
            description,
            tech_stack
        FROM projects
    """)

    rows = cursor.fetchall()

    project_list = []

    for row in rows:

        project_list.append({

            "title": row[0],

            "description": row[1],

            "tech": row[2]

        })

    return project_list