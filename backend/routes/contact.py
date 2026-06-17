from flask import Blueprint, request
from database import connection, cursor

contact = Blueprint("contact", __name__)

@contact.route("/api/contact", methods=["POST"])
def save_contact():

    data = request.json

    cursor.execute(
        """
        INSERT INTO contact_messages
        (name,email,message)
        VALUES(%s,%s,%s)
        """,
        (
            data["name"],
            data["email"],
            data["message"]
        )
    )

    connection.commit()

    return {
        "message": "Contact Saved Successfully"
    }