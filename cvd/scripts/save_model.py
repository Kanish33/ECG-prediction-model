import pickle
import joblib
import tensorflow as tf
import numpy as np
import os

# Define the model wrapper class
class ECGPredictor:
    def __init__(self, model_path):
        self.model = tf.keras.models.load_model(model_path)
        self.class_names = [
            "Normal",
            "Myocardial Infarction",
            "Abnormal Heartbeat",
            "History of Heart Attack",
            "Coronary Artery Disease"
        ]
    
    def preprocess_image(self, image):
        # Resize image to match model's input size
        img_resized = tf.image.resize(image, (224, 224))
        # Normalize pixel values
        img_normalized = img_resized / 255.0
        # Add batch dimension
        img_batch = tf.expand_dims(img_normalized, axis=0)
        return img_batch
    
    def predict(self, image):
        # Preprocess the image
        processed_image = self.preprocess_image(image)
        
        # Make prediction
        predictions = self.model.predict(processed_image)
        predicted_class = np.argmax(predictions[0])
        confidence = float(predictions[0][predicted_class] * 100)
        
        return {
            'diagnosis': self.class_names[predicted_class],
            'probability': confidence,
            'raw_predictions': predictions[0].tolist()
        }

def save_model_as_pickle():
    try:
        # Get the current directory
        current_dir = os.path.dirname(os.path.abspath(__file__))
        
        # Specify the model path
        model_path = os.path.join(current_dir, 'ecg_model.h5')
        
        # Check if model file exists
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found at {model_path}")
            
        print(f"Loading model from: {model_path}")
        predictor = ECGPredictor(model_path)
        
        # Save using pickle
        pickle_path = os.path.join(current_dir, 'ecg_model.pkl')
        with open(pickle_path, 'wb') as f:
            pickle.dump(predictor, f)
        
        # Save using joblib
        joblib_path = os.path.join(current_dir, 'ecg_model.joblib')
        joblib.dump(predictor, joblib_path)
        
        print(f"Model saved successfully as:")
        print(f"1. Pickle file: {pickle_path}")
        print(f"2. Joblib file: {joblib_path}")
        
        # Test the saved model
        test_predictor = joblib.load(joblib_path)
        print("Model loaded successfully for testing!")
        
    except Exception as e:
        print(f"Error saving model: {str(e)}")
        raise

if __name__ == "__main__":
    save_model_as_pickle()
