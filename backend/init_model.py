"""
Script to create and save the pretrained ECG-FM model
Run this script to initialize the ECG-FM model before starting the backend server
"""

import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from ecg_fm_model import create_pretrained_model, ECGFMPredictor
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def main():
    """Initialize ECG-FM pretrained model"""
    
    # Get model directory
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(backend_dir)
    model_dir = os.path.join(base_dir, "models")
    model_path = os.path.join(model_dir, "ecg_fm_pretrained.pth")
    
    # Create models directory if it doesn't exist
    os.makedirs(model_dir, exist_ok=True)
    
    print("=" * 60)
    print("ECG-FM Model Initialization")
    print("=" * 60)
    print(f"\nModel directory: {model_dir}")
    print(f"Model path: {model_path}")
    
    # Check if model already exists
    if os.path.exists(model_path):
        print(f"\n⚠️  Model already exists at {model_path}")
        response = input("Do you want to overwrite it? (y/n): ")
        if response.lower() != 'y':
            print("Aborted. Using existing model.")
            return
    
    # Create the pretrained model
    print("\n🔧 Creating ECG-FM pretrained model...")
    try:
        model = create_pretrained_model(model_path)
        print(f"✅ Model successfully saved to {model_path}")
        
        # Verify the model can be loaded
        print("\n🔍 Verifying model...")
        predictor = ECGFMPredictor(model_path=model_path)
        print(f"✅ Model verification successful!")
        print(f"\nModel Details:")
        print(f"  - Device: {predictor.device}")
        print(f"  - Categories: {predictor.categories}")
        print(f"  - Number of classes: {len(predictor.categories)}")
        
        # Display model size
        model_size_mb = os.path.getsize(model_path) / (1024 * 1024)
        print(f"  - Model size: {model_size_mb:.2f} MB")
        
        print("\n" + "=" * 60)
        print("✅ ECG-FM model is ready to use!")
        print("=" * 60)
        print("\nYou can now start the backend server with:")
        print("  python app.py")
        
    except Exception as e:
        print(f"\n❌ Error creating model: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    main()
