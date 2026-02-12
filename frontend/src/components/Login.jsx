import React, { useState } from 'react';
import { Heart, Mail, Lock, User, LogIn, Sparkles, Activity } from 'lucide-react';

// Test credentials - ALWAYS WORKS
const TEST_CREDENTIALS = {
    email: 'demo@ecg.com',
    password: 'demo123'
};

export default function Login({ onLogin, onSwitchToSignUp }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        // Simulate API call delay
        setTimeout(() => {
            // Check against test credentials
            if (email === TEST_CREDENTIALS.email && password === TEST_CREDENTIALS.password) {
                setSuccess(true);
                setTimeout(() => {
                    onLogin();
                }, 800);
            } else if (email && password) {
                // For any other credentials, show error but allow demo credentials hint
                setError('Invalid credentials. Use demo@ecg.com / demo123');
                setLoading(false);
            } else {
                setError('Please enter email and password');
                setLoading(false);
            }
        }, 600);
    };

    const handleQuickLogin = () => {
        setEmail(TEST_CREDENTIALS.email);
        setPassword(TEST_CREDENTIALS.password);
        setError(null);

        // Auto login after brief delay
        setTimeout(() => {
            setLoading(true);
            setTimeout(() => {
                setSuccess(true);
                setTimeout(() => {
                    onLogin();
                }, 800);
            }, 600);
        }, 300);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 opacity-90"></div>

            {/* Animated Circles */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            {/* Floating Hearts Animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <Heart className="absolute top-20 left-10 w-8 h-8 text-white/20 animate-float" style={{ animationDelay: '0s' }} />
                <Heart className="absolute top-40 right-20 w-6 h-6 text-white/10 animate-float" style={{ animationDelay: '1s' }} />
                <Activity className="absolute bottom-32 left-1/4 w-10 h-10 text-white/15 animate-float" style={{ animationDelay: '2s' }} />
                <Heart className="absolute bottom-20 right-1/3 w-7 h-7 text-white/20 animate-float" style={{ animationDelay: '3s' }} />
            </div>

            {/* Login Card */}
            <div className="relative w-full max-w-md z-10">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-75 animate-pulse"></div>

                {/* Main Card */}
                <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header Section */}
                    <div className="relative px-8 pt-10 pb-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white overflow-hidden">
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>

                        <div className="relative text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 shadow-lg animate-bounce-slow">
                                <Heart className="w-10 h-10 text-white drop-shadow-lg" />
                            </div>
                            <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">Welcome Back</h1>
                            <p className="text-blue-100 text-sm font-medium">ECG Analysis System</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="px-8 py-8">
                        {/* Quick Login Button */}
                        <div className="mb-6">
                            <button
                                type="button"
                                onClick={handleQuickLogin}
                                className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl group"
                            >
                                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                Quick Demo Login
                                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            </button>
                            <p className="text-center text-xs text-gray-500 mt-2 font-medium">
                                demo@ecg.com / demo123
                            </p>
                        </div>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-gray-500 font-medium">Or sign in manually</span>
                            </div>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-5">
                            {/* Email Input */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 font-medium"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="demo@ecg.com"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 font-medium"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="demo123"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-shake">
                                    <p className="text-red-700 text-sm font-medium">{error}</p>
                                </div>
                            )}

                            {/* Success Message */}
                            {success && (
                                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-lg animate-slideIn">
                                    <p className="text-green-700 text-sm font-medium flex items-center gap-2">
                                        <Sparkles className="w-4 h-4" />
                                        Login successful! Redirecting...
                                    </p>
                                </div>
                            )}

                            {/* Remember & Forgot */}
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                                    <span className="text-gray-600 group-hover:text-gray-800 font-medium">Remember me</span>
                                </label>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">Forgot password?</a>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                disabled={loading || success}
                                className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Signing In...</span>
                                    </>
                                ) : success ? (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        <span>Success!</span>
                                    </>
                                ) : (
                                    <>
                                        <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        <span>Sign In</span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Sign Up Link */}
                        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                            <p className="text-gray-600 font-medium">
                                Don't have an account?{' '}
                                <button
                                    onClick={onSwitchToSignUp}
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 font-bold hover:underline transition-all"
                                >
                                    Create Account
                                </button>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Info */}
                <div className="mt-6 text-center text-white/90 text-sm font-medium drop-shadow-lg">
                    <p>🔒 Secure Access • 🏥 Healthcare Certified • ⚡ Fast & Reliable</p>
                </div>
            </div>

            {/* Custom Animations CSS - Add to your global CSS */}
            <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-30px) rotate(10deg); opacity: 0.4; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        
        @keyframes slideIn {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-shake {
          animation: shake 0.5s;
        }
        
        .animate-slideIn {
          animation: slideIn 0.5s;
        }
      `}</style>
        </div>
    );
}
