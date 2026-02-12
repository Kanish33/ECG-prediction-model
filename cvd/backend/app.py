from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import logging
import base64
from io import BytesIO
from PIL import Image

# Import ECG-FM model
from ecg_fm_model import ECGFMPredictor

# Import chatbot
from chatbot import get_chatbot_response

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Initialize ECG-FM predictor
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "ecg_fm_pretrained.pth")

try:
    # Initialize ECG-FM predictor
    predictor = ECGFMPredictor(model_path=MODEL_PATH)
    logger.info(f"ECG-FM model loaded successfully from {MODEL_PATH}")
except Exception as e:
    logger.error(f"Failed to load ECG-FM model from {MODEL_PATH}: {e}")
    predictor = ECGFMPredictor()  # Initialize without pretrained weights
    logger.warning("Using initialized ECG-FM model without pretrained weights")


@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Predict CVD disease category from ECG image
    
    Accepts either:
    1. JSON with 'ecgPath' - path to ECG image file
    2. Form data with 'ecgImage' - uploaded image file
    3. JSON with 'ecgImageBase64' - base64 encoded image
    
    Returns:
    {
        'predicted_class': int,
        'diagnosis': str,
        'confidence': float,
        'probabilities': dict,
        'status': 'success'
    }
    """
    if predictor is None:
        return jsonify({'error': 'Model not loaded correctly', 'status': 'error'}), 500

    try:
        image_path = None
        temp_file = None
        
        # Handle different input types
        if request.is_json:
            data = request.json
            logger.info(f"Received JSON data")
            
            # Check for file path
            if 'ecgPath' in data:
                image_path = data['ecgPath']
                
                # Normalize the path
                if not os.path.isabs(image_path):
                    possible_paths = [
                        os.path.join(BASE_DIR, "assets", os.path.basename(image_path)),
                        os.path.join(BASE_DIR, image_path)
                    ]
                    found = False
                    for p in possible_paths:
                        if os.path.exists(p):
                            image_path = p
                            found = True
                            break
                    if not found:
                        logger.warning(f"File not found at searched paths. Using original: {image_path}")
            
            # Check for base64 encoded image
            elif 'ecgImageBase64' in data:
                base64_data = data['ecgImageBase64']
                # Remove data URL prefix if present
                if 'base64,' in base64_data:
                    base64_data = base64_data.split('base64,')[1]
                
                # Decode base64 to image
                image_data = base64.b64decode(base64_data)
                image = Image.open(BytesIO(image_data))
                
                # Save to temporary file
                temp_file = os.path.join(BASE_DIR, "temp_ecg.png")
                image.save(temp_file)
                image_path = temp_file
            
            else:
                return jsonify({'error': 'No ECG image provided (ecgPath or ecgImageBase64)', 'status': 'error'}), 400
        
        # Handle file upload
        elif 'ecgImage' in request.files:
            file = request.files['ecgImage']
            if file.filename == '':
                return jsonify({'error': 'No file selected', 'status': 'error'}), 400
            
            # Save uploaded file temporarily
            temp_file = os.path.join(BASE_DIR, "temp_ecg.png")
            file.save(temp_file)
            image_path = temp_file
        
        else:
            return jsonify({'error': 'No ECG image provided', 'status': 'error'}), 400
        
        # Verify image path exists
        if not os.path.exists(image_path):
            return jsonify({'error': f'Image file not found: {image_path}', 'status': 'error'}), 400
        
        logger.info(f"Processing ECG image: {image_path}")
        
        # Make prediction using ECG-FM
        result = predictor.predict(image_path)
        
        # Clean up temporary file
        if temp_file and os.path.exists(temp_file):
            os.remove(temp_file)
        
        if result['status'] == 'error':
            return jsonify(result), 500
        
        logger.info(f"Prediction successful: {result['diagnosis']} (confidence: {result['confidence']:.2%})")
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        import traceback
        traceback.print_exc()
        
        # Clean up temporary file on error
        if temp_file and os.path.exists(temp_file):
            try:
                os.remove(temp_file)
            except:
                pass
        
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


@app.route('/api/predict-batch', methods=['POST'])
def predict_batch():
    """
    Predict CVD disease categories for multiple ECG images
    
    Accepts JSON with 'ecgPaths' - list of paths to ECG image files
    
    Returns:
    {
        'results': [
            {
                'predicted_class': int,
                'diagnosis': str,
                'confidence': float,
                'probabilities': dict,
                'status': 'success'
            },
            ...
        ],
        'status': 'success'
    }
    """
    if predictor is None:
        return jsonify({'error': 'Model not loaded correctly', 'status': 'error'}), 500

    try:
        data = request.json
        image_paths = data.get('ecgPaths', [])
        
        if not image_paths:
            return jsonify({'error': 'No ECG image paths provided', 'status': 'error'}), 400
        
        logger.info(f"Processing {len(image_paths)} ECG images")
        
        # Make batch prediction
        results = predictor.predict_batch(image_paths)
        
        return jsonify({
            'results': results,
            'status': 'success'
        })
        
    except Exception as e:
        logger.error(f"Batch prediction error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


@app.route('/api/model-info', methods=['GET'])
def model_info():
    """
    Get information about the ECG-FM model
    """
    try:
        info = {
            'model_name': 'ECG-FM (ECG Foundation Model)',
            'model_type': 'Convolutional Neural Network',
            'num_classes': 4,
            'categories': predictor.categories if predictor else {},
            'input_size': '224x224',
            'device': str(predictor.device) if predictor else 'N/A',
            'status': 'loaded' if predictor else 'not loaded'
        }
        return jsonify(info)
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


@app.route('/api/test', methods=['GET'])
def test():
    """
    Test endpoint to verify backend is running
    """
    model_status = 'loaded' if predictor else 'not loaded'
    return jsonify({
        'message': 'Backend is working!',
        'model_status': model_status,
        'status': 'success'
    })


@app.route('/api/health', methods=['GET'])
def health():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'model_loaded': predictor is not None,
        'timestamp': os.popen('echo %date% %time%').read().strip()
    })


@app.route('/api/chatbot', methods=['POST'])
def chatbot_conversation():
    """
    Medical chatbot endpoint
    
    Accepts:
    {
        'message': str,
        'conversation_history': list (optional)
    }
    
    Returns:
    {
        'response': str,
        'status': 'success' or 'error',
        'model': str
    }
    """
    try:
        data = request.json
        message = data.get('message', '')
        conversation_history = data.get('conversation_history', [])
        
        if not message:
            return jsonify({
                'error': 'No message provided',
                'status': 'error'
            }), 400
        
        logger.info(f"Chatbot request: {message[:50]}...")
        
        # Get chatbot response
        result = get_chatbot_response(message, conversation_history)
        
        logger.info(f"Chatbot response generated (status: {result.get('status')})")
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Chatbot endpoint error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)