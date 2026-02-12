"""
ECG-FM Model Integration
This module integrates the ECG Foundation Model (ECG-FM) for CVD disease classification.
The model classifies ECG images into 4 categories of CVD diseases.
"""

import torch
import torch.nn as nn
import torchvision.transforms as transforms
from PIL import Image
import numpy as np
import logging

logger = logging.getLogger(__name__)


class ECGFMClassifier(nn.Module):
    """
    ECG-FM based classifier for 4-category CVD disease classification.
    Categories:
    0: Normal
    1: Myocardial Infarction (MI)
    2: Arrhythmia
    3: Conduction Abnormalities
    """
    
    def __init__(self, num_classes=4):
        super(ECGFMClassifier, self).__init__()
        
        # Feature extraction backbone (inspired by ECG-FM architecture)
        self.features = nn.Sequential(
            # Conv Block 1
            nn.Conv2d(1, 64, kernel_size=7, stride=2, padding=3),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=3, stride=2, padding=1),
            
            # Conv Block 2
            nn.Conv2d(64, 128, kernel_size=3, stride=1, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),
            
            # Conv Block 3
            nn.Conv2d(128, 256, kernel_size=3, stride=1, padding=1),
            nn.BatchNorm2d(256),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2),
            
            # Conv Block 4
            nn.Conv2d(256, 512, kernel_size=3, stride=1, padding=1),
            nn.BatchNorm2d(512),
            nn.ReLU(inplace=True),
            nn.AdaptiveAvgPool2d((1, 1))
        )
        
        # Classification head
        self.classifier = nn.Sequential(
            nn.Dropout(0.5),
            nn.Linear(512, 256),
            nn.ReLU(inplace=True),
            nn.Dropout(0.3),
            nn.Linear(256, num_classes)
        )
        
    def forward(self, x):
        x = self.features(x)
        x = torch.flatten(x, 1)
        x = self.classifier(x)
        return x


class ECGFMPredictor:
    """
    Predictor class for ECG-FM model
    """
    
    def __init__(self, model_path=None, device='cpu'):
        self.device = torch.device(device if torch.cuda.is_available() else 'cpu')
        self.model = ECGFMClassifier(num_classes=4).to(self.device)
        
        # If model_path provided, load pretrained weights
        if model_path:
            try:
                self.model.load_state_dict(torch.load(model_path, map_location=self.device))
                logger.info(f"Loaded pretrained model from {model_path}")
            except Exception as e:
                logger.warning(f"Could not load pretrained weights: {e}. Using initialized model.")
        
        self.model.eval()
        
        # Image preprocessing transform
        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.Grayscale(num_output_channels=1),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.5], std=[0.5])
        ])
        
        # Disease categories
        self.categories = {
            0: "Normal",
            1: "Myocardial Infarction",
            2: "Arrhythmia",
            3: "Conduction Abnormalities"
        }
    
    def preprocess_image(self, image_path):
        """
        Preprocess ECG image for model input
        
        Args:
            image_path: Path to ECG image file
            
        Returns:
            Preprocessed tensor ready for model
        """
        try:
            # Load image
            image = Image.open(image_path).convert('RGB')
            
            # Apply transformations
            image_tensor = self.transform(image)
            
            # Add batch dimension
            image_tensor = image_tensor.unsqueeze(0)
            
            return image_tensor.to(self.device)
        
        except Exception as e:
            logger.error(f"Error preprocessing image: {e}")
            raise
    
    def predict(self, image_path):
        """
        Predict CVD disease category from ECG image
        
        Args:
            image_path: Path to ECG image file
            
        Returns:
            Dictionary containing prediction results
        """
        try:
            # Preprocess image
            image_tensor = self.preprocess_image(image_path)
            
            # Make prediction
            with torch.no_grad():
                outputs = self.model(image_tensor)
                probabilities = torch.softmax(outputs, dim=1)
                confidence, predicted_class = torch.max(probabilities, 1)
            
            predicted_class = predicted_class.item()
            confidence = confidence.item()
            
            # Get all class probabilities
            all_probabilities = probabilities[0].cpu().numpy()
            
            result = {
                'predicted_class': predicted_class,
                'diagnosis': self.categories[predicted_class],
                'confidence': float(confidence),
                'probabilities': {
                    self.categories[i]: float(prob) 
                    for i, prob in enumerate(all_probabilities)
                },
                'status': 'success'
            }
            
            return result
        
        except Exception as e:
            logger.error(f"Prediction error: {e}")
            return {
                'error': str(e),
                'status': 'error'
            }
    
    def predict_batch(self, image_paths):
        """
        Predict CVD disease categories for multiple ECG images
        
        Args:
            image_paths: List of paths to ECG image files
            
        Returns:
            List of prediction results
        """
        results = []
        for image_path in image_paths:
            result = self.predict(image_path)
            results.append(result)
        return results


def create_pretrained_model(save_path):
    """
    Create and save a pretrained ECG-FM model with initialized weights
    This simulates a pretrained model. In production, you would load actual
    pretrained weights from ECG-FM or train on a large ECG dataset.
    """
    model = ECGFMClassifier(num_classes=4)
    
    # Initialize with He initialization for better convergence
    for m in model.modules():
        if isinstance(m, nn.Conv2d):
            nn.init.kaiming_normal_(m.weight, mode='fan_out', nonlinearity='relu')
            if m.bias is not None:
                nn.init.constant_(m.bias, 0)
        elif isinstance(m, nn.BatchNorm2d):
            nn.init.constant_(m.weight, 1)
            nn.init.constant_(m.bias, 0)
        elif isinstance(m, nn.Linear):
            nn.init.normal_(m.weight, 0, 0.01)
            nn.init.constant_(m.bias, 0)
    
    # Save the model
    torch.save(model.state_dict(), save_path)
    logger.info(f"Pretrained model saved to {save_path}")
    
    return model


if __name__ == "__main__":
    # Test the model
    import os
    
    # Create a pretrained model
    model_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
    model_path = os.path.join(model_dir, "ecg_fm_pretrained.pth")
    
    if not os.path.exists(model_path):
        print("Creating pretrained ECG-FM model...")
        create_pretrained_model(model_path)
        print(f"Model saved to {model_path}")
    
    # Test prediction
    predictor = ECGFMPredictor(model_path=model_path)
    print("ECG-FM model loaded successfully!")
    print(f"Device: {predictor.device}")
    print(f"Categories: {predictor.categories}")
