from flask import Blueprint
from database import cursor

# Create Blueprint
profile = Blueprint("profile", __name__)

@profile.route("/api/profile", methods=["GET"])
def get_profile():

    cursor.execute("""
        SELECT
            name,
            role,
            summary,
            email,
            phone,
            location
        FROM profile
        LIMIT 1
    """)

    data = cursor.fetchone()

    return {
        "name": data[0],
        "role": data[1],
        "summary": data[2],
        "email": data[3],
        "phone": data[4],
        "location": data[5]
    }