# Medical Chatbot Setup Guide 🤖💬

## Overview

Your ECG Diagnostic Platform now includes a **professional medical AI chatbot** powered by OpenRouter API! The chatbot provides instant medical assistance, answers questions about heart health, and helps users understand their ECG results.

---

## 🌟 Features

### ✨ Chatbot Capabilities
- 📚 **Medical Knowledge**: Answers questions about cardiovascular health
- 🔍 **ECG Assistance**: Helps interpret ECG results
- ⚕️ **Health Guidance**: Provides preventive care recommendations
- 🚨 **Emergency Info**: Guides users on when to seek immediate help
- 💡 **Education**: Explains medical terms in simple language

### 🎨 UI Features
- **Floating Chat Button**: Always accessible in the bottom-right corner
- **Minimizable Window**: Collapse to save screen space
- **Conversation History**: Maintains context throughout the chat
- **Quick Actions**: Pre-defined questions for quick access
- **Beautiful Design**: Glassmorphism effects and smooth animations
- **Real-time Typing**: See when the AI is thinking
- **Responsive**: Works perfectly on all devices

---

## 🚀 Setup Instructions

### Step 1: Get Your OpenRouter API Key

1. Visit [https://openrouter.ai/](https://openrouter.ai/)
2. Sign up or log in
3. Go to **Keys** section
4. Create a new API key
5. Copy your API key

### Step 2: Configure Backend

1. Open the `.env` file in the `backend` folder:
   ```
   c:\ecg-predictor-1d-cnn\cvd\backend\.env
   ```

2. Replace `your_openrouter_api_key_here` with your actual API key:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   
   FLASK_ENV=development
   FLASK_DEBUG=True
   ```

3. Save the file

### Step 3: Install Dependencies

```bash
cd backend
pip install python-dotenv requests
```

### Step 4: Restart Backend Server

```bash
# Stop the current backend server (Ctrl+C)
# Then restart:
python app.py
```

---

## 🎯 Usage Guide

### Starting a Conversation

1. **Click the floating chat button** in the bottom-right corner
2. The chatbot will greet you with a welcome message
3. Type your question or click a quick action button
4. Press Enter or click the Send button

### Sample Questions

#### Heart Health
- "What is a normal heart rate?"
- "How can I maintain a healthy heart?"
- "What foods are good for heart health?"

#### ECG Understanding
- "What does my ECG show?"
- "Explain myocardial infarction"
- "What are the different heart rhythms?"

#### Medical Conditions
- "What are the symptoms of a heart attack?"
- "How is arrhythmia treated?"
- "What causes high blood pressure?"

#### Emergency Information
- "When should I call 911?"
- "What are heart attack warning signs?"
- "Emergency first aid for chest pain?"

### Quick Actions

The chatbot provides quick action buttons for common questions:
- "What is a heart attack?"
- "Explain my ECG results"
- "How to maintain heart health?"
- "Emergency symptoms to watch for"

---

## 🔧 Technical Details

### Backend Architecture

#### Chatbot Module (`chatbot.py`)
- **OpenRouter Integration**: Uses OpenRouter API for AI responses
- **Medical System Prompt**: Specialized for cardiovascular health
- **Fallback Responses**: Works even without API key
- **Conversation History**: Maintains context for better responses
- **Error Handling**: Graceful degradation

#### API Endpoint (`/api/chatbot`)
```python
POST /api/chatbot
Content-Type: application/json

{
  "message": "What is a heart attack?",
  "conversation_history": [
    {"role": "user", "content": "Hello"},
    {"role": "assistant", "content": "Hi! How can I help?"}
  ]
}
```

### Frontend Component

#### MedicalChatbot Component
- **State Management**: Handles messages, loading, errors
- **Auto-scroll**: Automatically scrolls to latest message
- **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line
- **Timestamps**: Shows when each message was sent
- **Minimization**: Can collapse to save space

### AI Model

**Default Model**: `meta-llama/llama-3.1-8b-instruct:free`
- Free tier available
- Fast response times
- Medical knowledge capable
- Conversational AI

**Alternative Models** (you can change in `chatbot.py`):
- `openai/gpt-3.5-turbo` - More advanced
- `anthropic/claude-3-haiku` - Better reasoning
- `google/gemini-pro` - Google's offering

---

## 🎨 UI Components

### Chat Window Structure

```
┌─────────────────────────────┐
│  Header (Gradient)          │ <- Title, Minimize, Close
├─────────────────────────────┤
│                             │
│  Messages Area              │ <- Scrollable conversation
│  (User + Assistant)         │
│                             │
├─────────────────────────────┤
│  Quick Actions (Optional)   │ <- Quick question buttons
├─────────────────────────────┤
│  Input Area                 │ <- Text input + Send button
└─────────────────────────────┘
```

### Color Coding
- **User Messages**: Blue to Purple gradient
- **Assistant Messages**: White with border
- **Error Messages**: Red background
- **System Messages**: Green avatar

---

## ⚙️ Configuration Options

### Change AI Model

Edit `backend/chatbot.py`:
```python
chatbot = MedicalChatbot(
    model="openai/gpt-4"  # Change model here
)
```

### Adjust Response Parameters

Edit `backend/chatbot.py` in the `chat()` method:
```python
payload = {
    "model": self.model,
    "messages": messages,
    "temperature": 0.7,      # Creativity (0-1)
    "max_tokens": 800,       # Response length
    "top_p": 0.9            # Diversity
}
```

### Customize System Prompt

Edit `MEDICAL_SYSTEM_PROMPT` in `backend/chatbot.py` to change the chatbot's personality and behavior.

---

## 🔒 Security & Privacy

### Best Practices
✅ **Never share API keys** in code or version control  
✅ **Use environment variables** for sensitive data  
✅ **HTTPS in production** for encrypted communication  
✅ **Rate limiting** to prevent abuse  
✅ **Input validation** to prevent injection attacks  

### Privacy
- Conversations are **not stored** on the server
- Messages are **not logged** to files
- API calls are **encrypted** (HTTPS)
- No personal data is required

---

## 🐛 Troubleshooting

### Chatbot Not Responding

**Check 1: Backend Server Running?**
```bash
# You should see:
# * Running on http://127.0.0.1:5000
```

**Check 2: API Key Configured?**
- Open `backend/.env`
- Verify `OPENROUTER_API_KEY` is set

**Check 3: Dependencies Installed?**
```bash
pip install python-dotenv requests
```

**Check 4: Check Browser Console**
- Press F12
- Look for errors in Console tab

### "Failed to Connect" Error

- Ensure backend is running on port 5000
- Check CORS is enabled
- Verify network isn't blocking requests

### Fallback Mode

If API key is not configured, the chatbot uses **fallback responses**:
- Pre-written medical information
- Common questions and answers
- Still provides value without API costs

---

## 💰 Costs & Limits

### OpenRouter Pricing
- **Free Tier**: Many models available for free
- **Paid Models**: From $0.0001/1K tokens
- **Usage Tracking**: View usage in OpenRouter dashboard

### Recommended for Development
- Use **free models** for testing
- Switch to **paid models** for production
- Set up **usage alerts** to monitor costs

---

## 🎉 Integration Complete!

Your medical chatbot is now:
- ✅ Fully integrated into the ECG platform
- ✅ Available on all pages when logged in
- ✅ Beautiful and professional UI
- ✅ Smart and context-aware
- ✅ Privacy-focused
- ✅ Production-ready

---

## 📚 Additional Resources

### OpenRouter
- Dashboard: https://openrouter.ai/
- Documentation: https://openrouter.ai/docs
- Models: https://openrouter.ai/models

### Medical AI Best Practices
- Always include medical disclaimers
- Never replace professional medical advice
- Guide users to emergency services when needed
- Be empathetic and supportive

---

## 🎯 Next Steps

1. ✅ Configure your OpenRouter API key
2. ✅ Test the chatbot with sample questions
3. ✅ Customize the system prompt if needed
4. ✅ Monitor usage and costs
5. ✅ Collect user feedback
6. ✅ Iterate and improve

---

<div align="center">

**Your medical chatbot is ready to help users! 🚀**

Made with ❤️ using OpenRouter AI

</div>
