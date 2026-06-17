from flask import Blueprint
from database import cursor

experience = Blueprint("experience", __name__)

@experience.route("/api/experience", methods=["GET"])
def get_experience():

    cursor.execute("""
        SELECT
            company,
            designation,
            duration,
            description
        FROM experience
        LIMIT 1
    """)

    data = cursor.fetchone()

    return {
        "company": data[0],
        "designation": data[1],
        "duration": data[2],
        "description": data[3]
    }