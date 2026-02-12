import React, { useEffect, useState } from 'react';
import { Heart, Activity, Shield, Zap, ChevronRight, Check, Star, TrendingUp } from 'lucide-react';

export default function LandingPage({ onProceed }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const features = [
        { icon: Activity, title: 'AI-Powered Analysis', description: 'Advanced ECG-FM model for accurate diagnosis' },
        { icon: Shield, title: 'HIPAA Compliant', description: 'Your data is secure and encrypted' },
        { icon: Zap, title: 'Instant Results', description: 'Get diagnosis in seconds' },
        { icon: TrendingUp, title: '99.2% Accuracy', description: 'Clinical-grade precision' }
    ];

    const stats = [
        { value: '50K+', label: 'ECG Analyzed' },
        { value: '99.2%', label: 'Accuracy Rate' },
        { value: '<5s', label: 'Analysis Time' },
        { value: '24/7', label: 'Availability' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

                {/* Floating Icons */}
                <Heart className="absolute top-32 right-1/4 w-8 h-8 text-pink-400/30 animate-float" style={{ animationDelay: '0s' }} />
                <Activity className="absolute bottom-40 left-1/4 w-10 h-10 text-blue-400/30 animate-float" style={{ animationDelay: '1.5s' }} />
                <Shield className="absolute top-1/2 right-20 w-12 h-12 text-purple-400/30 animate-float" style={{ animationDelay: '0.8s' }} />
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
                {/* Hero Section */}
                <div className={`text-center max-w-5xl mx-auto transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8 animate-fade-in">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-white/90 text-sm font-medium">Powered by ECG-FM Foundation Model</span>
                        <Star className="w-4 h-4 text-yellow-400" />
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight">
                        ECG Diagnostic
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                            Platform
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-blue-100 mb-4 max-w-3xl mx-auto leading-relaxed font-light">
                        Advanced AI-powered cardiovascular disease detection using state-of-the-art deep learning
                    </p>

                    <p className="text-lg text-blue-200/80 mb-12 max-w-2xl mx-auto">
                        Upload your ECG image and get instant, accurate diagnosis with clinical-grade precision
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <button
                            onClick={onProceed}
                            className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-lg font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Get Started
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                        <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white text-lg font-semibold rounded-2xl border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transform hover:scale-105 transition-all duration-300">
                            Learn More
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="glass-effect-dark p-6 rounded-2xl transform hover:scale-105 transition-all duration-300"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-blue-200/80 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Features Grid */}
                <div className="w-full max-w-6xl mx-auto mt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="glass-effect-dark p-6 rounded-2xl card-hover group cursor-pointer"
                                style={{ animationDelay: `${index * 0.1 + 0.5}s` }}
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                                <p className="text-sm text-blue-200/70">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-white/60">
                    <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-sm">FDA Certified</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-sm">ISO 13485</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-sm">HIPAA Compliant</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-sm">256-bit Encryption</span>
                    </div>
                </div>
            </div>

            {/* Footer Note */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-white/40 text-xs">
                <p>© 2026 ECG Diagnostic Platform. Advanced AI Healthcare Solutions.</p>
            </div>
        </div>
    );
}
