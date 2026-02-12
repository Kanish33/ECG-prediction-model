import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Heart, Loader, AlertCircle, Minimize2, Maximize2 } from 'lucide-react';

export default function MedicalChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "👋 Hello! I'm your medical AI assistant. I can help you understand ECG results, heart health, and cardiovascular conditions. How can I assist you today?",
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Auto-scroll to bottom of chat
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && !isMinimized) {
            inputRef.current?.focus();
        }
    }, [isOpen, isMinimized]);

    const sendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = {
            role: 'user',
            content: inputMessage,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);
        setError(null);

        try {
            // Prepare conversation history for context
            const conversationHistory = messages.map(msg => ({
                role: msg.role,
                content: msg.content
            }));

            const response = await fetch('http://localhost:5000/api/chatbot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: inputMessage,
                    conversation_history: conversationHistory
                })
            });

            const data = await response.json();

            if (data.status === 'success') {
                const assistantMessage = {
                    role: 'assistant',
                    content: data.response,
                    timestamp: new Date(),
                    model: data.model
                };
                setMessages(prev => [...prev, assistantMessage]);
            } else {
                throw new Error(data.error || 'Failed to get response');
            }
        } catch (err) {
            setError(err.message);
            const errorMessage = {
                role: 'assistant',
                content: "I apologize, but I'm having trouble connecting. Please make sure the backend server is running and try again.",
                timestamp: new Date(),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const quickActions = [
        "What is a heart attack?",
        "Explain my ECG results",
        "How to maintain heart health?",
        "Emergency symptoms to watch for"
    ];

    const handleQuickAction = (action) => {
        setInputMessage(action);
        inputRef.current?.focus();
    };

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-blue-500/50 transform hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center group"
                >
                    <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className={`fixed ${isMinimized ? 'bottom-6 right-6 w-80' : 'bottom-6 right-6 w-96'} z-50 transition-all duration-300`}>
                    <div className="glass-effect rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-200/50 flex flex-col" style={{ height: isMinimized ? '60px' : '600px' }}>
                        {/* Chat Header */}
                        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-4 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                            <div className="relative flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                        <Bot className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Medical AI Assistant</h3>
                                        <p className="text-xs text-white/80">Always here to help</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setIsMinimized(!isMinimized)}
                                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    >
                                        {isMinimized ? <Maximize2 className="w-5 h-5" /> : <Minimize2 className="w-5 h-5" />}
                                    </button>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages Area */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-gray-50 to-blue-50/30">
                                    {messages.map((message, index) => (
                                        <div
                                            key={index}
                                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                                        >
                                            <div className={`flex items-start gap-2 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                                {/* Avatar */}
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${message.role === 'user'
                                                        ? 'bg-gradient-to-br from-blue-600 to-purple-600'
                                                        : message.isError
                                                            ? 'bg-gradient-to-br from-red-500 to-rose-500'
                                                            : 'bg-gradient-to-br from-green-500 to-emerald-500'
                                                    }`}>
                                                    {message.role === 'user' ? (
                                                        <User className="w-5 h-5 text-white" />
                                                    ) : message.isError ? (
                                                        <AlertCircle className="w-5 h-5 text-white" />
                                                    ) : (
                                                        <Bot className="w-5 h-5 text-white" />
                                                    )}
                                                </div>

                                                {/* Message Bubble */}
                                                <div className={`rounded-2xl px-4 py-3 ${message.role === 'user'
                                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                                        : message.isError
                                                            ? 'bg-red-50 text-red-900 border-2 border-red-200'
                                                            : 'bg-white text-gray-800 border-2 border-gray-200'
                                                    }`}>
                                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                                    <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-gray-500'
                                                        }`}>
                                                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Loading Indicator */}
                                    {isLoading && (
                                        <div className="flex justify-start animate-fade-in">
                                            <div className="flex items-start gap-2 max-w-[85%]">
                                                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                                                    <Bot className="w-5 h-5 text-white" />
                                                </div>
                                                <div className="bg-white rounded-2xl px-4 py-3 border-2 border-gray-200">
                                                    <div className="flex items-center gap-2">
                                                        <Loader className="w-4 h-4 text-blue-600 animate-spin" />
                                                        <p className="text-sm text-gray-600">Thinking...</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Quick Actions */}
                                {messages.length === 1 && (
                                    <div className="px-4 py-3 bg-white border-t border-gray-200">
                                        <p className="text-xs font-semibold text-gray-600 mb-2">Quick Questions:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {quickActions.map((action, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handleQuickAction(action)}
                                                    className="text-xs px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                                                >
                                                    {action}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Input Area */}
                                <div className="p-4 bg-white border-t border-gray-200">
                                    <div className="flex items-end gap-2">
                                        <div className="flex-1">
                                            <textarea
                                                ref={inputRef}
                                                value={inputMessage}
                                                onChange={(e) => setInputMessage(e.target.value)}
                                                onKeyPress={handleKeyPress}
                                                placeholder="Ask about heart health, ECG results..."
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none resize-none transition-all font-medium text-sm"
                                                rows="2"
                                                disabled={isLoading}
                                            />
                                        </div>
                                        <button
                                            onClick={sendMessage}
                                            disabled={!inputMessage.trim() || isLoading}
                                            className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex-shrink-0"
                                        >
                                            <Send className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                        <Heart className="w-3 h-3 text-red-500" />
                                        AI-powered medical assistant • Not a substitute for professional advice
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
