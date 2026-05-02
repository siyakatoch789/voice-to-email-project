from flask import Blueprint, request, jsonify
from services.email_service import send_email  # adjust if different

voice_bp = Blueprint("voice_bp", __name__)

@voice_bp.route("/voice-to-email", methods=["POST"])
def voice_to_email():
    try:
        data = request.get_json()
        message = data.get("message")

        print("Received message:", message)

        if not message:
            return jsonify({"success": False, "message": "No message provided"}), 400

        # send email
        send_email(
            to_email="siyakatoch789@gmail.com",
            subject="Voice to Email",
            body=message
        )

        return jsonify({"success": True, "message": "Email sent successfully!"})

    except Exception as e:
        print("Error:", str(e))
        return jsonify({"success": False, "message": "Failed to send email"}), 500