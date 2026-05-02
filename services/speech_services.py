
from google.cloud import speech_v1p1beta1 as speech
from config.config import config
import io

def speech_to_text(audio_file):
    client = speech.SpeechClient.from_service_account_json(
    config.GOOGLE_CREDENTIALS
)
    

    audio_content = audio_file.read()

    audio = speech.RecognitionAudio(content=audio_content)

    config_recognition = speech.RecognitionConfig(
        encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
        sample_rate_hertz=16000,
        language_code="en-US"
    )

    response = client.recognize(config=config_recognition, audio=audio)

    if not response.results:
        return "Could not understand audio"

    return response.results[0].alternatives[0].transcript
