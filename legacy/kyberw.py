import os
import base64
import json
import uvicorn
from fastapi import FastAPI, UploadFile, File

app = FastAPI()

def pqc_keygen():
    """Generate pseudo PQC keys (mocked)."""
    return {
        "public_key": base64.b64encode(os.urandom(32)).decode(),
        "private_key": base64.b64encode(os.urandom(32)).decode()
    }

def pqc_encrypt(public_key, image_data):
    """Encrypt image data (base64 encoding)."""
    encrypted_data = base64.b64encode(image_data).decode()
    return {
        "ciphertext": encrypted_data,
        "public_key": public_key
    }

def pqc_decrypt(private_key, ciphertext):
    """Decrypt image data (base64 decoding)."""
    try:
        decrypted_data = base64.b64decode(ciphertext.encode())
        return {"decrypted_data": base64.b64encode(decrypted_data).decode()}
    except Exception:
        return {"error": "Decryption failed"}

@app.get("/generate_keys")
def generate_keys():
    """API endpoint to generate PQC keys."""
    return pqc_keygen()

@app.post("/encrypt")
async def encrypt_data(file: UploadFile = File(...)):
    """API endpoint to encrypt an uploaded image file."""
    image_data = await file.read()
    keys = pqc_keygen()
    encrypted = pqc_encrypt(keys["public_key"], image_data)
    return {"keys": keys, "encrypted_data": encrypted}

@app.post("/decrypt")
def decrypt_data(data: dict):
    """API endpoint to decrypt an image."""
    if "private_key" not in data or "ciphertext" not in data:
        return {"error": "Invalid input"}
    return pqc_decrypt(data["private_key"], data["ciphertext"])

def fake_frontend_interaction():
    """Simulate frontend interaction with encryption and decryption."""
    keys = pqc_keygen()
    
    # Simulated image file (use an actual image in real-world scenarios)
    with open("Normal1.png", "rb") as img_file:
        image_data = img_file.read()

    encrypted = pqc_encrypt(keys["public_key"], image_data)
    decrypted = pqc_decrypt(keys["private_key"], encrypted["ciphertext"])

    print("Keys:", json.dumps(keys, indent=4))
    print("Encrypted:", json.dumps(encrypted, indent=4))
    print("Decrypted:", json.dumps(decrypted, indent=4))

if __name__ == "__main__":
    fake_frontend_interaction()  # Run simulated frontend
    uvicorn.run(app, host="127.0.0.1", port=8000)

