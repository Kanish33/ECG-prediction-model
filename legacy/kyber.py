from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pqcrypto.kem.kyber768 as kyber
import base64

app = FastAPI()

# Store keys and encrypted data (for simplicity, using in-memory storage)
key_store = {}
data_store = {}

class EncryptRequest(BaseModel):
    data: str
    user_id: str

class DecryptRequest(BaseModel):
    encrypted_data: str
    user_id: str

@app.post("/encrypt")
def encrypt_data(request: EncryptRequest):
    public_key, secret_key = kyber.generate_keypair()
    ciphertext, shared_secret = kyber.enc(public_key)

    key_store[request.user_id] = {
        "public_key": base64.b64encode(public_key).decode(),
        "secret_key": base64.b64encode(secret_key).decode(),
        "shared_secret": base64.b64encode(shared_secret).decode(),
    }
    data_store[request.user_id] = base64.b64encode(ciphertext).decode()

    return {"encrypted_data": data_store[request.user_id]}

@app.post("/decrypt")
def decrypt_data(request: DecryptRequest):
    if request.user_id not in key_store:
        raise HTTPException(status_code=404, detail="User not found")

    secret_key = base64.b64decode(key_store[request.user_id]["secret_key"])
    ciphertext = base64.b64decode(request.encrypted_data)
    shared_secret = kyber.dec(ciphertext, secret_key)

    return {"decrypted_data": base64.b64encode(shared_secret).decode()}

@app.post("/store")
def store_encrypted_data(request: EncryptRequest):
    data_store[request.user_id] = request.data
    return {"message": "Data stored successfully"}

@app.get("/fetch/{user_id}")
def fetch_encrypted_data(user_id: str):
    if user_id not in data_store:
        raise HTTPException(status_code=404, detail="No data found")
    return {"encrypted_data": data_store[user_id]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
