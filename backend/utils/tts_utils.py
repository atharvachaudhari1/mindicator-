# backend/utils/tts_utils.py
import os
from dotenv import load_dotenv

load_dotenv()

os.makedirs("static/audio", exist_ok=True)

_api_key = os.getenv("ELEVENLABS_API_KEY")
client = None
if _api_key:
    try:
        from elevenlabs.client import ElevenLabs
        client = ElevenLabs(api_key=_api_key)
    except ImportError:
        pass  # elevenlabs not installed

VOICE_ID = "JBFqnCBsd6RMkjVDRZzb"
MODEL_ID = "eleven_multilingual_v2"

def generate_voiceover(text: str, batch_id: str) -> str:
    if not client:
        raise RuntimeError("ELEVENLABS_API_KEY not set. Add it to backend/.env for voiceover generation.")
    output_path = f"static/audio/batch_{batch_id}.mp3"

    audio_stream = client.text_to_speech.convert(
        text=text,
        voice_id=VOICE_ID,
        model_id=MODEL_ID,
        output_format="mp3_44100_128",
    )

    # ✅ WRITE STREAM PROPERLY
    with open(output_path, "wb") as f:
        for chunk in audio_stream:
            if chunk:
                f.write(chunk)

    print("🔊 ElevenLabs audio generated:", output_path)
    return output_path