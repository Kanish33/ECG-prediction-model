import os
import tensorflow as tf

# Test path resolution
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "model02.keras")

print(f"Current working directory: {os.getcwd()}")
print(f"__file__: {__file__}")
print(f"BASE_DIR: {BASE_DIR}")
print(f"MODEL_PATH: {MODEL_PATH}")
print(f"Model file exists: {os.path.exists(MODEL_PATH)}")

if os.path.exists(MODEL_PATH):
    print(f"File size: {os.path.getsize(MODEL_PATH)} bytes")
    try:
        model = tf.keras.models.load_model(MODEL_PATH)
        print("✓ Model loaded successfully!")
        print(f"Model summary: {model.summary()}")
    except Exception as e:
        print(f"✗ Failed to load model: {e}")
else:
    print("✗ Model file not found!")
    print("\nListing models directory:")
    models_dir = os.path.join(BASE_DIR, "models")
    if os.path.exists(models_dir):
        for item in os.listdir(models_dir):
            full_path = os.path.join(models_dir, item)
            if os.path.isfile(full_path):
                print(f"  - {item} ({os.path.getsize(full_path)} bytes)")
            else:
                print(f"  - {item}/ (directory)")
