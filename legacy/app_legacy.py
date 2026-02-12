from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
import cv2
from sklearn.preprocessing import StandardScaler
import os

app = Flask(__name__)
CORS(app)

# Load the pre-trained model
MODEL_PATH = "model02.keras"
model = tf.keras.models.load_model(MODEL_PATH)

def process_ecg_image(file_path):
    img = cv2.imread(file_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        raise ValueError("Failed to load image")
    
    # Extract Lead II (adjust coordinates based on your image format)
    x_start, x_end, y_start, y_end = 130, 180, 10, 280
    lead_ii = img[y_start:y_end, x_start:x_end]
    lead_ii_resized = cv2.resize(lead_ii, (1000, 1))
    return lead_ii_resized.flatten().reshape(-1, 1)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # Get user inputs
        age = float(data['age'])
        sex = float(data['sex'])
        height = float(data['height'])
        weight = float(data['weight'])
        
        # Process ECG image path
        ecg_path = data['ecgPath']
        lead_ii_signal = process_ecg_image(ecg_path)
        
        # Normalize data
        scaler = StandardScaler()
        user_data = np.array([[age, sex, height, weight, 0, 0, 0]])
        user_data_normalized = scaler.fit_transform(user_data)
        lead_ii_normalized = scaler.fit_transform(lead_ii_signal)
        
        # Expand ECG signal for model input
        lead_ii_expanded = np.tile(lead_ii_normalized, (1, 12))
        lead_ii_expanded = lead_ii_expanded.reshape(1, 1000, 12)
        
        # Make prediction
        prediction = model.predict([user_data_normalized, lead_ii_expanded])
        
        # Get prediction class and confidence
        predicted_class = int(np.argmax(prediction, axis=1)[0])
        confidence = float(np.max(prediction))
        
        return jsonify({
            'predictedClass': predicted_class,
            'confidence': confidence,
            'status': 'success'
        })
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500

@app.route('/test', methods=['GET'])
def test():
    return jsonify({'message': 'Backend is working!'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)