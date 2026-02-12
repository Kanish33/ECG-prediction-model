"""
Test script for ECG-FM model integration
This script tests the ECG-FM model with sample ECG images
"""

import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from ecg_fm_model import ECGFMPredictor
import logging
from PIL import Image
import numpy as np

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def create_sample_ecg_image(save_path):
    """Create a sample ECG image for testing"""
    # Create a simple synthetic ECG-like image
    width, height = 224, 224
    image = Image.new('L', (width, height), color=255)
    pixels = image.load()
    
    # Draw a simple ECG-like waveform
    for x in range(width):
        # Simple sinusoidal pattern
        y = int(height / 2 + 30 * np.sin(x * 0.1))
        # Add QRS complex-like spikes
        if x % 50 < 5:
            y = int(height / 2 - 40)
        
        # Draw the line
        for dy in range(-2, 3):
            if 0 <= y + dy < height:
                pixels[x, y + dy] = 0
    
    image.save(save_path)
    logger.info(f"Sample ECG image created at {save_path}")
    return save_path


def test_ecg_fm_model():
    """Test the ECG-FM model"""
    
    print("=" * 60)
    print("ECG-FM Model Test")
    print("=" * 60)
    
    # Get paths
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(backend_dir)
    model_path = os.path.join(base_dir, "models", "ecg_fm_pretrained.pth")
    assets_dir = os.path.join(base_dir, "assets")
    
    # Create assets directory if it doesn't exist
    os.makedirs(assets_dir, exist_ok=True)
    
    # Check if model exists
    if not os.path.exists(model_path):
        print(f"\n❌ Model not found at {model_path}")
        print("Please run 'python init_model.py' first to create the model.")
        return False
    
    print(f"\n✅ Model found at {model_path}")
    
    # Initialize predictor
    print("\n🔧 Initializing ECG-FM predictor...")
    try:
        predictor = ECGFMPredictor(model_path=model_path)
        print(f"✅ Predictor initialized successfully!")
        print(f"  - Device: {predictor.device}")
        print(f"  - Categories: {predictor.categories}")
    except Exception as e:
        print(f"❌ Failed to initialize predictor: {e}")
        import traceback
        traceback.print_exc()
        return False
    
    # Check for existing ECG images in assets
    ecg_images = []
    if os.path.exists(assets_dir):
        ecg_images = [f for f in os.listdir(assets_dir) 
                     if f.lower().endswith(('.png', '.jpg', '.jpeg'))]
    
    # If no images found, create a sample
    if not ecg_images:
        print("\n📝 No ECG images found in assets directory.")
        print("Creating a sample ECG image for testing...")
        sample_path = os.path.join(assets_dir, "sample_ecg.png")
        create_sample_ecg_image(sample_path)
        ecg_images = ["sample_ecg.png"]
    
    # Test predictions
    print(f"\n🔍 Testing predictions on {len(ecg_images)} image(s)...")
    print("-" * 60)
    
    for img_name in ecg_images[:3]:  # Test up to 3 images
        img_path = os.path.join(assets_dir, img_name)
        print(f"\nTesting: {img_name}")
        
        try:
            result = predictor.predict(img_path)
            
            if result['status'] == 'success':
                print(f"  ✅ Prediction successful!")
                print(f"  📊 Diagnosis: {result['diagnosis']}")
                print(f"  🎯 Confidence: {result['confidence']:.2%}")
                print(f"  📈 Probabilities:")
                for category, prob in result['probabilities'].items():
                    print(f"     - {category}: {prob:.2%}")
            else:
                print(f"  ❌ Prediction failed: {result.get('error', 'Unknown error')}")
        
        except Exception as e:
            print(f"  ❌ Error: {e}")
            import traceback
            traceback.print_exc()
    
    print("\n" + "=" * 60)
    print("✅ ECG-FM model test completed!")
    print("=" * 60)
    
    return True


def test_batch_prediction():
    """Test batch prediction"""
    
    print("\n" + "=" * 60)
    print("Testing Batch Prediction")
    print("=" * 60)
    
    # Get paths
    backend_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(backend_dir)
    model_path = os.path.join(base_dir, "models", "ecg_fm_pretrained.pth")
    assets_dir = os.path.join(base_dir, "assets")
    
    # Initialize predictor
    predictor = ECGFMPredictor(model_path=model_path)
    
    # Get all ECG images
    ecg_images = [os.path.join(assets_dir, f) for f in os.listdir(assets_dir) 
                 if f.lower().endswith(('.png', '.jpg', '.jpeg'))][:3]
    
    if not ecg_images:
        print("No ECG images found for batch testing.")
        return
    
    print(f"\n🔍 Testing batch prediction on {len(ecg_images)} images...")
    
    try:
        results = predictor.predict_batch(ecg_images)
        
        for i, (img_path, result) in enumerate(zip(ecg_images, results)):
            print(f"\n  Image {i+1}: {os.path.basename(img_path)}")
            if result['status'] == 'success':
                print(f"    Diagnosis: {result['diagnosis']}")
                print(f"    Confidence: {result['confidence']:.2%}")
            else:
                print(f"    Error: {result.get('error', 'Unknown error')}")
        
        print("\n✅ Batch prediction test completed!")
    
    except Exception as e:
        print(f"❌ Batch prediction failed: {e}")
        import traceback
        traceback.print_exc()


if __name__ == "__main__":
    # Run tests
    if test_ecg_fm_model():
        test_batch_prediction()
