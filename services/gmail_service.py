from config.config import config

import base64
from email.mime.text import MIMEText
from googleapiclient.discovery import build
from google_auth_oauthlib.flow import InstalledAppFlow
from google.oauth2.credentials import Credentials

SCOPES = ["https://www.googleapis.com/auth/gmail.send"]

def get_gmail_service():
    creds = None

    import os
    if os.path.exists(config.TOKEN_FILE):
        creds = Credentials.from_authorized_user_file(config.TOKEN_FILE, SCOPES)

    if not creds:
        flow = InstalledAppFlow.from_client_secrets_file(config.GOOGLE_CREDENTIALS, SCOPES)
        creds = flow.run_local_server(port=0)

        with open(config.TOKEN_FILE, "w") as token:
            token.write(creds.to_json())

    service = build("gmail", "v1", credentials=creds)
    return service

def send_email(to, subject, message_text):
    service = get_gmail_service()

    message = MIMEText(message_text)
    message["to"] = to
    message["subject"] = subject

    raw = base64.urlsafe_b64encode(message.as_bytes()).decode()

    body = {"raw": raw}

    service.users().messages().send(userId="me", body=body).execute()
