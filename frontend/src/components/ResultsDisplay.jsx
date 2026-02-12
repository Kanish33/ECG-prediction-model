import React from 'react';
import { Activity, Heart, AlertTriangle, CheckCircle, TrendingUp, Clock, Stethoscope, Info, AlertCircle } from 'lucide-react';

export default function ResultsDisplay({ results }) {
    if (!results) return null;

    const getDiagnosisColor = (diagnosis) => {
        const diagnosisLower = diagnosis?.toLowerCase() || '';
        if (diagnosisLower.includes('normal')) return 'green';
        if (diagnosisLower.includes('infarction') || diagnosisLower.includes('mi')) return 'red';
        if (diagnosisLower.includes('history')) return 'orange';
        return 'blue';
    };

    const color = getDiagnosisColor(results.diagnosis);
    const confidencePercent = (results.confidence * 100).toFixed(1);
    const isNormal = results.diagnosis?.toLowerCase().includes('normal');

    const colorClasses = {
        green: {
            bg: 'bg-green-50',
            border: 'border-green-300',
            text: 'text-green-900',
            gradient: 'from-green-500 to-emerald-500',
            icon: 'text-green-600',
            badge: 'bg-green-100 text-green-800'
        },
        red: {
            bg: 'bg-red-50',
            border: 'border-red-300',
            text: 'text-red-900',
            gradient: 'from-red-500 to-rose-500',
            icon: 'text-red-600',
            badge: 'bg-red-100 text-red-800'
        },
        orange: {
            bg: 'bg-orange-50',
            border: 'border-orange-300',
            text: 'text-orange-900',
            gradient: 'from-orange-500 to-amber-500',
            icon: 'text-orange-600',
            badge: 'bg-orange-100 text-orange-800'
        },
        blue: {
            bg: 'bg-blue-50',
            border: 'border-blue-300',
            text: 'text-blue-900',
            gradient: 'from-blue-500 to-indigo-500',
            icon: 'text-blue-600',
            badge: 'bg-blue-100 text-blue-800'
        }
    };

    const classes = colorClasses[color];

    // Get recommendations based on diagnosis
    const getRecommendations = () => {
        if (isNormal) {
            return {
                title: 'Maintain Heart Health',
                items: [
                    'Continue regular physical activity (150 min/week)',
                    'Maintain a balanced, heart-healthy diet',
                    'Schedule annual check-ups',
                    'Monitor blood pressure regularly'
                ]
            };
        } else {
            return {
                title: 'Important Next Steps',
                items: [
                    '⚠️ Consult a cardiologist immediately',
                    'Do not ignore chest pain or discomfort',
                    'Avoid strenuous physical activity',
                    'Take prescribed medications as directed',
                    'Schedule follow-up ECG and tests'
                ]
            };
        }
    };

    const recommendations = getRecommendations();

    // Probability data
    const probabilities = results.probabilities || {};
    const probabilityData = Object.entries(probabilities).map(([category, prob]) => ({
        category,
        probability: (prob * 100).toFixed(1),
        width: `${prob * 100}%`
    })).sort((a, b) => parseFloat(b.probability) - parseFloat(a.probability));

    return (
        <div className="mt-8 space-y-6 animate-fade-in">
            {/* Main Results Card */}
            <div className="glass-effect rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-200/50">
                {/* Header */}
                <div className={`px-8 py-6 bg-gradient-to-r ${classes.gradient} text-white`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                <Activity className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold">ECG Analysis Complete</h2>
                                <p className="text-white/90 text-sm font-medium mt-1">Powered by ECG-FM AI Model</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-white/80 mb-1">Analysis Time</div>
                            <div className="flex items-center gap-1 text-white font-bold">
                                <Clock className="w-4 h-4" />
                                <span>&lt;3s</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Content */}
                <div className="p-8 space-y-6">
                    {/* Diagnosis Section */}
                    <div className={`${classes.bg} border-2 ${classes.border} rounded-2xl p-6 relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/50 to-transparent rounded-full -mr-16 -mt-16"></div>
                        <div className="relative">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    {isNormal ? (
                                        <CheckCircle className={`w-12 h-12 ${classes.icon}`} />
                                    ) : (
                                        <AlertTriangle className={`w-12 h-12 ${classes.icon}`} />
                                    )}
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-600 mb-1">DIAGNOSIS</h3>
                                        <p className={`text-3xl font-bold ${classes.text}`}>
                                            {results.diagnosis || results.predicted_class || 'Unknown'}
                                        </p>
                                    </div>
                                </div>
                                <div className={`${classes.badge} px-4 py-2 rounded-xl font-bold text-sm`}>
                                    Class {results.predicted_class || 'N/A'}
                                </div>
                            </div>

                            {!isNormal && (
                                <div className="mt-4 p-4 bg-white rounded-xl border border-red-200">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-semibold text-red-900 mb-1">Medical Attention Required</p>
                                            <p className="text-xs text-red-700">Please consult with a healthcare professional for proper diagnosis and treatment plan.</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Confidence Score */}
                    <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <TrendingUp className={`w-6 h-6 ${classes.icon}`} />
                                <h3 className="text-lg font-bold text-gray-900">Confidence Level</h3>
                            </div>
                            <span className="text-3xl font-bold gradient-text-blue">{confidencePercent}%</span>
                        </div>

                        <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`absolute top-0 left-0 h-full bg-gradient-to-r ${classes.gradient} rounded-full transition-all duration-1000 ease-out shadow-lg`}
                                style={{ width: `${confidencePercent}%` }}
                            >
                                <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                            </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                            <Info className="w-4 h-4" />
                            <span>
                                {confidencePercent >= 90 ? 'Very High Confidence' : confidencePercent >= 75 ? 'High Confidence' : 'Moderate Confidence'}
                            </span>
                        </div>
                    </div>

                    {/* Probability Distribution */}
                    {probabilityData.length > 0 && (
                        <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
                            <div className="flex items-center gap-3 mb-5">
                                <Stethoscope className="w-6 h-6 text-blue-600" />
                                <h3 className="text-lg font-bold text-gray-900">Probability Distribution</h3>
                            </div>
                            <div className="space-y-4">
                                {probabilityData.map((item, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="font-semibold text-gray-700">{item.category}</span>
                                            <span className={`font-bold ${parseFloat(item.probability) > 50 ? 'text-blue-600' : 'text-gray-500'}`}>
                                                {item.probability}%
                                            </span>
                                        </div>
                                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${parseFloat(item.probability) > 50 ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-300'} rounded-full transition-all duration-700`}
                                                style={{ width: item.width }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Recommendations */}
                    <div className={`${isNormal ? 'bg-green-50' : 'bg-red-50'} border-2 ${isNormal ? 'border-green-200' : 'border-red-200'} rounded-2xl p-6`}>
                        <div className="flex items-center gap-3 mb-4">
                            <Heart className={`w-6 h-6 ${isNormal ? 'text-green-600' : 'text-red-600'}`} />
                            <h3 className={`text-lg font-bold ${isNormal ? 'text-green-900' : 'text-red-900'}`}>
                                {recommendations.title}
                            </h3>
                        </div>
                        <ul className="space-y-2.5">
                            {recommendations.items.map((item, index) => (
                                <li key={index} className={`flex items-start gap-3 text-sm ${isNormal ? 'text-green-800' : 'text-red-800'}`}>
                                    <CheckCircle className={`w-4 h-4 ${isNormal ? 'text-green-600' : 'text-red-600'} mt-0.5 flex-shrink-0`} />
                                    <span className="font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Disclaimer */}
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
                        <div className="flex items-start gap-3">
                            <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-amber-900">
                                <p className="font-bold mb-1">Medical Disclaimer</p>
                                <p className="leading-relaxed">
                                    This AI analysis is for informational purposes only and should not replace professional medical advice.
                                    Always consult with a qualified healthcare provider for accurate diagnosis and treatment.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
