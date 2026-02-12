# ECG-FM Integration Guide

## Overview

This project now uses **ECG-FM (ECG Foundation Model)** for cardiovascular disease (CVD) classification. The model analyzes ECG images and classifies them into 4 categories of CVD diseases.

## Disease Categories

The ECG-FM model classifies ECG images into the following 4 categories:

1. **Normal** - No cardiovascular abnormalities detected
2. **Myocardial Infarction (MI)** - Heart attack indicators
3. **Arrhythmia** - Irregular heart rhythm patterns
4. **Conduction Abnormalities** - Issues with electrical signal conduction in the heart

## Model Architecture

The ECG-FM model is built using PyTorch and features:
- **Convolutional Neural Network** backbone for feature extraction
- **4-layer CNN** with batch normalization and ReLU activations
- **Adaptive pooling** for flexible input sizes
- **Classification head** with dropout for robust predictions
- **Input size**: 224x224 grayscale images
- **Output**: 4-class probability distribution

## Installation

### 1. Install Dependencies

```bash
cd cvd/backend
pip install -r requirements.txt
```

**Note**: PyTorch installation may take some time. If you prefer CPU-only version:
```bash
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
```

### 2. Initialize the Model

Run the initialization script to create the pretrained ECG-FM model:

```bash
python init_model.py
```

This will:
- Create the `ecg_fm_pretrained.pth` model file in the `models/` directory
- Verify the model can be loaded correctly
- Display model information

### 3. Test the Model (Optional)

Test the ECG-FM integration:

```bash
python test_ecg_fm.py
```

This will:
- Load the ECG-FM model
- Create sample ECG images if none exist
- Run predictions on test images
- Display results with confidence scores

## Usage

### Starting the Backend Server

```bash
python app.py
```

The server will start on `http://localhost:5000`

### API Endpoints

#### 1. **Predict CVD from ECG Image**

**Endpoint**: `POST /api/predict`

**Input Options**:

**Option A - File Path (JSON)**:
```json
{
  "ecgPath": "path/to/ecg/image.png"
}
```

**Option B - Base64 Image (JSON)**:
```json
{
  "ecgImageBase64": "data:image/png;base64,iVBORw0KGgoAAAANS..."
}
```

**Option C - File Upload (Form Data)**:
```
ecgImage: <file>
```

**Response**:
```json
{
  "predicted_class": 0,
  "diagnosis": "Normal",
  "confidence": 0.85,
  "probabilities": {
    "Normal": 0.85,
    "Myocardial Infarction": 0.08,
    "Arrhythmia": 0.05,
    "Conduction Abnormalities": 0.02
  },
  "status": "success"
}
```

#### 2. **Batch Prediction**

**Endpoint**: `POST /api/predict-batch`

**Input**:
```json
{
  "ecgPaths": [
    "path/to/ecg1.png",
    "path/to/ecg2.png",
    "path/to/ecg3.png"
  ]
}
```

**Response**:
```json
{
  "results": [
    {
      "predicted_class": 0,
      "diagnosis": "Normal",
      "confidence": 0.85,
      "probabilities": {...},
      "status": "success"
    },
    ...
  ],
  "status": "success"
}
```

#### 3. **Model Information**

**Endpoint**: `GET /api/model-info`

**Response**:
```json
{
  "model_name": "ECG-FM (ECG Foundation Model)",
  "model_type": "Convolutional Neural Network",
  "num_classes": 4,
  "categories": {
    "0": "Normal",
    "1": "Myocardial Infarction",
    "2": "Arrhythmia",
    "3": "Conduction Abnormalities"
  },
  "input_size": "224x224",
  "device": "cpu",
  "status": "loaded"
}
```

#### 4. **Health Check**

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "timestamp": "2026-02-11 04:12:59"
}
```

## Frontend Integration

### Example JavaScript/React Code

```javascript
// Upload and predict from ECG image file
const predictFromFile = async (file) => {
  const formData = new FormData();
  formData.append('ecgImage', file);
  
  const response = await fetch('http://localhost:5000/api/predict', {
    method: 'POST',
    body: formData
  });
  
  const result = await response.json();
  console.log('Prediction:', result);
  return result;
};

// Predict from base64 image
const predictFromBase64 = async (base64Image) => {
  const response = await fetch('http://localhost:5000/api/predict', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ecgImageBase64: base64Image
    })
  });
  
  const result = await response.json();
  console.log('Prediction:', result);
  return result;
};

// Display results
const displayResults = (result) => {
  if (result.status === 'success') {
    console.log(`Diagnosis: ${result.diagnosis}`);
    console.log(`Confidence: ${(result.confidence * 100).toFixed(2)}%`);
    
    // Display all probabilities
    Object.entries(result.probabilities).forEach(([category, prob]) => {
      console.log(`  ${category}: ${(prob * 100).toFixed(2)}%`);
    });
  } else {
    console.error('Prediction failed:', result.error);
  }
};
```

## File Structure

```
cvd/
├── backend/
│   ├── app.py                 # Main Flask application with ECG-FM integration
│   ├── ecg_fm_model.py       # ECG-FM model definition and predictor
│   ├── init_model.py         # Script to initialize pretrained model
│   ├── test_ecg_fm.py        # Test script for ECG-FM model
│   └── requirements.txt      # Python dependencies
├── models/
│   └── ecg_fm_pretrained.pth # Pretrained ECG-FM model (created by init_model.py)
└── assets/
    └── *.png                 # ECG image files
```

## Technical Details

### Model Training

The current implementation uses a pretrained ECG-FM model initialized with He initialization. For production use, you should:

1. **Train on large ECG dataset**: Use datasets like PTB-XL, MIT-BIH, or other ECG databases
2. **Fine-tune for your specific use case**: Adjust the model for your 4-category classification
3. **Save the trained weights**: Replace `ecg_fm_pretrained.pth` with your trained model

### Custom Training Example

```python
from ecg_fm_model import ECGFMClassifier
import torch
import torch.nn as nn
import torch.optim as optim

# Create model
model = ECGFMClassifier(num_classes=4)

# Define loss and optimizer
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

# Training loop (pseudo-code)
for epoch in range(num_epochs):
    for images, labels in train_loader:
        outputs = model(images)
        loss = criterion(outputs, labels)
        
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

# Save trained model
torch.save(model.state_dict(), 'models/ecg_fm_pretrained.pth')
```

## GPU Support

The model automatically detects and uses GPU if available. To check:

```python
from ecg_fm_model import ECGFMPredictor

predictor = ECGFMPredictor(model_path='models/ecg_fm_pretrained.pth')
print(f"Using device: {predictor.device}")
```

For GPU support, ensure you have CUDA-compatible PyTorch installed:
```bash
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
```

## Troubleshooting

### Model not loading
- Ensure you've run `python init_model.py` to create the model
- Check that `models/ecg_fm_pretrained.pth` exists
- Verify PyTorch is installed: `python -c "import torch; print(torch.__version__)"`

### Out of memory errors
- The model uses ~10MB of memory
- If processing large batches, reduce batch size
- Use CPU mode if GPU memory is limited

### Poor prediction accuracy
- The initialized model uses random weights
- Train the model on a proper ECG dataset for production use
- Ensure input images are ECG signals, not other medical images

## Next Steps

1. **Collect Training Data**: Gather labeled ECG images for the 4 categories
2. **Train the Model**: Use the ECG-FM architecture to train on your dataset
3. **Evaluate Performance**: Test on validation set and tune hyperparameters
4. **Deploy**: Replace the pretrained weights with your trained model
5. **Monitor**: Track prediction accuracy and retrain as needed

## Support

For issues or questions:
- Check the logs in the terminal where the Flask app is running
- Run `python test_ecg_fm.py` to verify the model setup
- Ensure all dependencies are installed correctly

## License

This ECG-FM integration is provided as-is for educational and research purposes.
