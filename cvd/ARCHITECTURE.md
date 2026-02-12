# ECG-FM System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         ECG-FM CVD Predictor                        │
│                    System Architecture Diagram                      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                           INPUT LAYER                                │
│                                                                      │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐           │
│  │  File Upload │   │  Base64 Data │   │  File Path   │           │
│  │   (multipart)│   │    (JSON)    │   │    (JSON)    │           │
│  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘           │
│         └──────────────────┴──────────────────┘                     │
│                            │                                         │
│                      ECG Image Input                                │
│                       (PNG/JPG/JPEG)                                │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      FLASK REST API LAYER                           │
│                     (Port 5000, Flask-CORS)                         │
│                                                                      │
│  Endpoints:                                                         │
│  ┌──────────────────────────────────────────────────────┐          │
│  │  POST   /api/predict           - Single prediction   │          │
│  │  POST   /api/predict-batch     - Batch predictions   │          │
│  │  GET    /api/model-info        - Model information   │          │
│  │  GET    /api/health            - Health check        │          │
│  │  GET    /api/test              - Server status       │          │
│  └──────────────────────────────────────────────────────┘          │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    IMAGE PREPROCESSING                              │
│                                                                      │
│  ┌──────────────────────────────────────────────────┐              │
│  │  1. Load image (PIL/OpenCV)                      │              │
│  │  2. Resize to 224x224                            │              │
│  │  3. Convert to grayscale                         │              │
│  │  4. Convert to tensor                            │              │
│  │  5. Normalize (mean=0.5, std=0.5)                │              │
│  └──────────────────────────────────────────────────┘              │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      ECG-FM MODEL (PyTorch)                         │
│                    models/ecg_fm_pretrained.pth                     │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │              FEATURE EXTRACTION BACKBONE                 │       │
│  │                                                          │       │
│  │  Conv Block 1:  1 → 64 channels                         │       │
│  │    Conv2d(kernel=7, stride=2) → BatchNorm → ReLU        │       │
│  │    → MaxPool2d                                           │       │
│  │                                                          │       │
│  │  Conv Block 2:  64 → 128 channels                       │       │
│  │    Conv2d(kernel=3) → BatchNorm → ReLU → MaxPool2d      │       │
│  │                                                          │       │
│  │  Conv Block 3:  128 → 256 channels                      │       │
│  │    Conv2d(kernel=3) → BatchNorm → ReLU → MaxPool2d      │       │
│  │                                                          │       │
│  │  Conv Block 4:  256 → 512 channels                      │       │
│  │    Conv2d(kernel=3) → BatchNorm → ReLU                  │       │
│  │    → AdaptiveAvgPool2d(1×1)                             │       │
│  └──────────────────────┬───────────────────────────────────┘       │
│                         │                                            │
│                         ▼                                            │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │              CLASSIFICATION HEAD                         │       │
│  │                                                          │       │
│  │  Dropout(0.5)                                            │       │
│  │    → Linear(512 → 256)                                   │       │
│  │    → ReLU                                                │       │
│  │    → Dropout(0.3)                                        │       │
│  │    → Linear(256 → 4)                                     │       │
│  │    → Softmax                                             │       │
│  └──────────────────────┬───────────────────────────────────┘       │
│                         │                                            │
│  Total Parameters: ~10M                                             │
│  Input Size: 224×224×1                                              │
│  Output Size: 4 classes                                             │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    4 DISEASE CATEGORIES                             │
│                                                                      │
│  ┌───────────┐  ┌──────────────┐  ┌────────────┐  ┌─────────────┐ │
│  │  Class 0  │  │   Class 1    │  │  Class 2   │  │  Class 3    │ │
│  │           │  │              │  │            │  │             │ │
│  │  Normal   │  │ Myocardial   │  │ Arrhythmia │  │ Conduction  │ │
│  │           │  │ Infarction   │  │            │  │Abnormalities│ │
│  │           │  │    (MI)      │  │            │  │             │ │
│  │    🟢     │  │     🔴       │  │     🟠     │  │     🟡      │ │
│  └───────────┘  └──────────────┘  └────────────┘  └─────────────┘ │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         OUTPUT LAYER                                │
│                                                                      │
│  ┌──────────────────────────────────────────────────────┐          │
│  │  JSON Response:                                      │          │
│  │  {                                                   │          │
│  │    "predicted_class": 0,                            │          │
│  │    "diagnosis": "Normal",                           │          │
│  │    "confidence": 0.8523,                            │          │
│  │    "probabilities": {                               │          │
│  │      "Normal": 0.8523,                              │          │
│  │      "Myocardial Infarction": 0.0821,               │          │
│  │      "Arrhythmia": 0.0456,                          │          │
│  │      "Conduction Abnormalities": 0.0200             │          │
│  │    },                                               │          │
│  │    "status": "success"                              │          │
│  │  }                                                  │          │
│  └──────────────────────────────────────────────────────┘          │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      FRONTEND INTERFACE                             │
│                    ecg_fm_demo.html                                 │
│                                                                      │
│  ┌────────────────────────────────────────────────────┐            │
│  │  Features:                                         │            │
│  │  • Drag & drop file upload                         │            │
│  │  • Image preview                                   │            │
│  │  • Real-time predictions                           │            │
│  │  • Animated probability bars                       │            │
│  │  • Beautiful gradient UI                           │            │
│  │  • Responsive design                               │            │
│  └────────────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                          DATA FLOW SUMMARY
═══════════════════════════════════════════════════════════════════════

1. User uploads ECG image via frontend
2. Image sent to Flask API endpoint
3. Image preprocessed (resize, grayscale, normalize)
4. ECG-FM model processes image through CNN layers
5. Model outputs 4-class probability distribution
6. API returns JSON with diagnosis and confidence
7. Frontend displays results with animated visualizations

═══════════════════════════════════════════════════════════════════════
                         TECHNICAL SPECIFICATIONS
═══════════════════════════════════════════════════════════════════════

Backend:
  • Framework: Flask 2.0+
  • ML Framework: PyTorch 2.0+
  • CORS: Enabled (flask-cors)
  • Port: 5000

Model:
  • Architecture: Custom CNN (ECG-FM inspired)
  • Parameters: ~10 million
  • Input: 224×224 grayscale images
  • Output: 4-class softmax
  • Device: CPU/GPU auto-detection

Frontend:
  • Type: Single-page HTML/CSS/JavaScript
  • Styling: Custom CSS with gradients
  • Upload: Drag-and-drop + file browser
  • Display: Animated probability bars

═══════════════════════════════════════════════════════════════════════
                            FILE LOCATIONS
═══════════════════════════════════════════════════════════════════════

Backend:
  c:\ecg-predictor-1d-cnn\cvd\backend\app.py
  c:\ecg-predictor-1d-cnn\cvd\backend\ecg_fm_model.py

Model Weights:
  c:\ecg-predictor-1d-cnn\cvd\models\ecg_fm_pretrained.pth

Frontend:
  c:\ecg-predictor-1d-cnn\cvd\frontend\ecg_fm_demo.html

Documentation:
  c:\ecg-predictor-1d-cnn\cvd\README_ECG_FM.md
  c:\ecg-predictor-1d-cnn\cvd\ECG_FM_GUIDE.md

═══════════════════════════════════════════════════════════════════════
```
