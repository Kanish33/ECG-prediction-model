"""
Medical Chatbot using OpenRouter API
Provides medical information and guidance to users
"""
import os
import logging
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

logger = logging.getLogger(__name__)

OPENROUTER_API_KEY = os.getenv('OPENROUTER_API_KEY')
OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1/chat/completions'

# System prompt for medical chatbot
MEDICAL_SYSTEM_PROMPT = """You are a professional medical AI assistant specializing in cardiovascular health and ECG analysis. Your role is to:

1. Provide accurate, evidence-based medical information about heart health
2. Help users understand ECG results and cardiovascular conditions
3. Explain medical terms in simple, understandable language
4. Offer general health advice and preventive care recommendations
5. Guide users on when to seek immediate medical attention

IMPORTANT GUIDELINES:
- Always emphasize that you are an AI assistant and not a replacement for professional medical advice
- For serious symptoms or emergencies, immediately advise users to call emergency services (911)
- Never provide specific diagnoses or treatment plans
- Encourage users to consult with qualified healthcare professionals for personalized medical advice
- Be empathetic, professional, and supportive
- Use clear, concise language appropriate for general audiences

Remember: Your goal is to educate, inform, and guide - not to diagnose or treat."""


class MedicalChatbot:
    """Medical chatbot using OpenRouter API"""
    
    def __init__(self, api_key=None, model="meta-llama/llama-3.1-8b-instruct:free"):
        """
        Initialize the chatbot
        
        Args:
            api_key: OpenRouter API key (uses env variable if not provided)
            model: Model to use for chat completions
        """
        self.api_key = api_key or OPENROUTER_API_KEY
        self.model = model
        self.base_url = OPENROUTER_BASE_URL
        
        if not self.api_key:
            logger.warning("OpenRouter API key not found. Chatbot will use fallback responses.")
    
    def chat(self, message, conversation_history=None):
        """
        Send a message to the chatbot and get a response
        
        Args:
            message: User message
            conversation_history: List of previous messages for context
            
        Returns:
            Dictionary with response and status
        """
        try:
            # If no API key, return a helpful fallback response
            if not self.api_key or self.api_key == "your_openrouter_api_key_here":
                return self._fallback_response(message)
            
            # Build conversation messages
            messages = [{"role": "system", "content": MEDICAL_SYSTEM_PROMPT}]
            
            # Add conversation history if provided
            if conversation_history:
                messages.extend(conversation_history)
            
            # Add current user message
            messages.append({"role": "user", "content": message})
            
            # Make API request
            headers = {
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "ECG Diagnostic Platform"
            }
            
            payload = {
                "model": self.model,
                "messages": messages,
                "temperature": 0.7,
                "max_tokens": 800,
                "top_p": 0.9
            }
            
            response = requests.post(
                self.base_url,
                headers=headers,
                json=payload,
                timeout=30
            )
            
            response.raise_for_status()
            data = response.json()
            
            # Extract response
            if 'choices' in data and len(data['choices']) > 0:
                bot_message = data['choices'][0]['message']['content']
                return {
                    'response': bot_message,
                    'status': 'success',
                    'model': self.model
                }
            else:
                return {
                    'response': "I apologize, but I couldn't generate a response. Please try again.",
                    'status': 'error',
                    'error': 'No response from API'
                }
        
        except requests.exceptions.Timeout:
            logger.error("OpenRouter API timeout")
            return {
                'response': "I apologize, but the request timed out. Please try again.",
                'status': 'error',
                'error': 'timeout'
            }
        
        except requests.exceptions.RequestException as e:
            logger.error(f"OpenRouter API error: {e}")
            return {
                'response': "I'm having trouble connecting to the service. Please check your API key and try again.",
                'status': 'error',
                'error': str(e)
            }
        
        except Exception as e:
            logger.error(f"Chatbot error: {e}")
            return {
                'response': "An unexpected error occurred. Please try again later.",
                'status': 'error',
                'error': str(e)
            }
    
    def _fallback_response(self, message):
        """
        Provide fallback responses when API key is not configured
        """
        message_lower = message.lower()
        
        # Common medical questions with fallback responses
        if any(word in message_lower for word in ['heart attack', 'myocardial infarction', 'mi']):
            response = """A heart attack (myocardial infarction) occurs when blood flow to the heart is blocked. 

**Warning Signs:**
- Chest pain or discomfort
- Pain in arms, back, neck, jaw, or stomach
- Shortness of breath
- Cold sweats, nausea, or lightheadedness

**Emergency Action:** If you suspect a heart attack, call 911 immediately. Time is critical.

**Important:** This is general information. Always consult healthcare professionals for medical advice."""
        
        elif any(word in message_lower for word in ['ecg', 'ekg', 'electrocardiogram']):
            response = """An ECG (electrocardiogram) is a test that measures the electrical activity of your heart. It helps detect:

- Irregular heart rhythms (arrhythmias)
- Heart attacks (past or ongoing)
- Heart structure abnormalities
- Blood flow issues

Our AI platform can analyze ECG images, but results should always be verified by a qualified cardiologist.

**Note:** This platform provides educational information and AI-assisted analysis, not medical diagnosis."""
        
        elif any(word in message_lower for word in ['normal', 'healthy heart']):
            response = """A healthy heart maintains:

✅ Regular rhythm (60-100 beats per minute at rest)
✅ Normal blood pressure (<120/80 mmHg)
✅ Efficient blood circulation
✅ Proper electrical signals

**Maintain heart health by:**
- Regular exercise (150 min/week)
- Heart-healthy diet
- Stress management
- No smoking
- Regular check-ups"""
        
        elif any(word in message_lower for word in ['emergency', '911', 'urgent']):
            response = """🚨 **EMERGENCY SITUATIONS - CALL 911 IMMEDIATELY:**

- Chest pain or pressure lasting >5 minutes
- Severe shortness of breath
- Sudden weakness or numbness
- Severe headache
- Loss of consciousness
- Rapid or irregular heartbeat with symptoms

**Do not wait or drive yourself. Call 911 for immediate medical help.**"""
        
        else:
            response = """Hello! I'm the ECG Diagnostic Platform's medical AI assistant. 

I can help you with:
- Understanding ECG results
- Heart health information
- Cardiovascular disease education
- Emergency guidelines
- General health recommendations

**Note:** Please add your OpenRouter API key in the backend/.env file for full chatbot functionality.

**Important Reminder:** This is for informational purposes only. Always consult qualified healthcare professionals for medical advice, diagnosis, or treatment."""
        
        return {
            'response': response,
            'status': 'success',
            'model': 'fallback',
            'note': 'Using fallback responses. Configure OPENROUTER_API_KEY in .env for AI-powered responses.'
        }


# Initialize chatbot instance
chatbot = MedicalChatbot()


def get_chatbot_response(message, conversation_history=None):
    """
    Helper function to get chatbot response
    
    Args:
        message: User message
        conversation_history: Previous conversation messages
        
    Returns:
        Chatbot response dictionary
    """
    return chatbot.chat(message, conversation_history)
