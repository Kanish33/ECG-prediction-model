import React from 'react';
import { Heart, Activity, AlertCircle, Shield, TrendingDown, Zap, Brain, FileText } from 'lucide-react';

export default function HeartDiseasesPage() {
    const diseases = [
        {
            id: 1,
            title: 'Normal Heart Function',
            icon: Heart,
            color: 'green',
            gradient: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-50',
            iconColor: 'text-green-600',
            description: 'A healthy cardiovascular system with normal electrical activity and proper blood circulation.',
            details: [
                'Heart rate: 60-100 beats per minute',
                'Regular rhythm without abnormalities',
                'Proper blood pressure levels',
                'Normal ECG wave patterns',
                'Efficient oxygen delivery'
            ],
            prevention: [
                'Regular aerobic exercise (150 min/week)',
                'Balanced Mediterranean diet',
                'Maintain healthy BMI (18.5-24.9)',
                'Stress management and adequate sleep',
                'Annual health screenings'
            ]
        },
        {
            id: 2,
            title: 'Myocardial Infarction (MI)',
            subtitle: 'Heart Attack',
            icon: Activity,
            color: 'red',
            gradient: 'from-red-500 to-rose-500',
            bgColor: 'bg-red-50',
            iconColor: 'text-red-600',
            description: 'Acute blockage of coronary arteries leading to heart muscle damage requiring immediate medical intervention.',
            details: [
                'Chest pain or pressure (lasting >5 minutes)',
                'Pain radiating to arm, jaw, or back',
                'Shortness of breath and cold sweats',
                'Nausea, vomiting, or dizziness',
                'Extreme fatigue or anxiety'
            ],
            emergency: [
                '🚨 Call emergency services (911) immediately',
                'Chew aspirin (if not allergic) - 325mg',
                'Rest in comfortable position',
                'Loosen tight clothing',
                'Stay calm and await medical help'
            ],
            prevention: [
                'Control blood pressure and cholesterol',
                'Quit smoking and limit alcohol',
                'Manage diabetes effectively',
                'Regular cardio check-ups',
                'Know family history'
            ]
        },
        {
            id: 3,
            title: 'Previous Myocardial Infarction',
            subtitle: 'Post-Heart Attack',
            icon: TrendingDown,
            color: 'orange',
            gradient: 'from-orange-500 to-amber-500',
            bgColor: 'bg-orange-50',
            iconColor: 'text-orange-600',
            description: 'Cardiac tissue scarring and remodeling following a previous heart attack, requiring ongoing management.',
            details: [
                'Visible scarring on ECG readings',
                'Potential arrhythmias or abnormal rhythms',
                'Reduced cardiac output capacity',
                'Increased risk of future events',
                'May affect heart structure'
            ],
            treatment: [
                'Daily aspirin and beta-blockers',
                'ACE inhibitors or ARBs',
                'Statins for cholesterol management',
                'Cardiac rehabilitation program',
                'Regular echocardiograms'
            ],
            lifestyle: [
                'Gradual return to physical activity',
                'Low-sodium, heart-healthy diet',
                'Weight management',
                'Smoking cessation',
                'Stress reduction techniques'
            ]
        },
        {
            id: 4,
            title: 'Abnormal Heartbeat',
            subtitle: 'Arrhythmias',
            icon: Zap,
            color: 'purple',
            gradient: 'from-purple-500 to-indigo-500',
            bgColor: 'bg-purple-50',
            iconColor: 'text-purple-600',
            description: 'Irregular heart rhythms caused by disrupted electrical signals, ranging from benign to life-threatening.',
            details: [
                'Atrial fibrillation (AFib) - most common',
                'Ventricular tachycardia',
                'Bradycardia (slow heart rate)',
                'Tachycardia (fast heart rate)',
                'Premature contractions'
            ],
            symptoms: [
                'Palpitations or fluttering',
                'Dizziness or lightheadedness',
                'Chest discomfort',
                'Shortness of breath',
                'Fatigue or weakness'
            ],
            management: [
                'Medications (anti-arrhythmics)',
                'Electrical cardioversion',
                'Catheter ablation',
                'Pacemaker or ICD implantation',
                'Lifestyle modifications'
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-100 rounded-full mb-6">
                        <Heart className="w-6 h-6 text-red-600 animate-pulse" />
                        <span className="text-red-900 font-bold">Cardiovascular Health Information</span>
                    </div>
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Heart Disease
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
                            Encyclopedia
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Comprehensive guide to understanding cardiovascular conditions, symptoms, and management strategies
                    </p>
                </div>

                {/* Disease Cards */}
                <div className="space-y-8">
                    {diseases.map((disease, index) => (
                        <div
                            key={disease.id}
                            className="glass-effect rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-200/50 card-hover"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Card Header */}
                            <div className={`p-6 bg-gradient-to-r ${disease.gradient} text-white relative overflow-hidden`}>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                                <div className="relative flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                            <disease.icon className="w-9 h-9 text-white" />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-bold mb-1">{disease.title}</h2>
                                            {disease.subtitle && (
                                                <p className="text-white/90 text-sm font-medium">{disease.subtitle}</p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="hidden md:block">
                                        <FileText className="w-12 h-12 text-white/30" />
                                    </div>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-8">
                                {/* Description */}
                                <p className="text-gray-700 text-lg leading-relaxed mb-6 font-medium">
                                    {disease.description}
                                </p>

                                {/* Content Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {/* Details */}
                                    {disease.details && (
                                        <div className={`${disease.bgColor} rounded-2xl p-6 border-2 border-${disease.color}-200`}>
                                            <div className="flex items-center gap-2 mb-4">
                                                <Brain className={`w-5 h-5 ${disease.iconColor}`} />
                                                <h3 className={`font-bold ${disease.iconColor} text-lg`}>
                                                    {disease.color === 'green' ? 'Characteristics' : 'Key Indicators'}
                                                </h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.details.map((detail, idx) => (
                                                    <li key={idx} className={`flex items-start gap-2 text-sm text-${disease.color}-900`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${disease.iconColor} mt-2 flex-shrink-0`}></span>
                                                        <span className="font-medium">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Emergency/Symptoms */}
                                    {disease.emergency && (
                                        <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <AlertCircle className="w-5 h-5 text-red-600" />
                                                <h3 className="font-bold text-red-900 text-lg">Emergency Action</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.emergency.map((action, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-red-900">
                                                        <span className="font-bold text-red-600 flex-shrink-0">{idx + 1}.</span>
                                                        <span className="font-medium">{action}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {disease.symptoms && (
                                        <div className={`${disease.bgColor} rounded-2xl p-6 border-2 border-${disease.color}-200`}>
                                            <div className="flex items-center gap-2 mb-4">
                                                <AlertCircle className={`w-5 h-5 ${disease.iconColor}`} />
                                                <h3 className={`font-bold ${disease.iconColor} text-lg`}>Common Symptoms</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.symptoms.map((symptom, idx) => (
                                                    <li key={idx} className={`flex items-start gap-2 text-sm text-${disease.color}-900`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${disease.iconColor} mt-2 flex-shrink-0`}></span>
                                                        <span className="font-medium">{symptom}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {disease.treatment && (
                                        <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Shield className="w-5 h-5 text-blue-600" />
                                                <h3 className="font-bold text-blue-900 text-lg">Medical Treatment</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.treatment.map((item, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-blue-900">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
                                                        <span className="font-medium">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {disease.management && (
                                        <div className="bg-indigo-50 rounded-2xl p-6 border-2 border-indigo-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Zap className="w-5 h-5 text-indigo-600" />
                                                <h3 className="font-bold text-indigo-900 text-lg">Management</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.management.map((item, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-indigo-900">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></span>
                                                        <span className="font-medium">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Prevention */}
                                    {disease.prevention && (
                                        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 border-2 border-green-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Shield className="w-5 h-5 text-green-600" />
                                                <h3 className="font-bold text-green-900 text-lg">Prevention</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.prevention.map((tip, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-green-900">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0"></span>
                                                        <span className="font-medium">{tip}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {disease.lifestyle && (
                                        <div className="bg-amber-50 rounded-2xl p-6 border-2 border-amber-200">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Heart className="w-5 h-5 text-amber-600" />
                                                <h3 className="font-bold text-amber-900 text-lg">Lifestyle Changes</h3>
                                            </div>
                                            <ul className="space-y-2.5">
                                                {disease.lifestyle.map((item, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-amber-900">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 flex-shrink-0"></span>
                                                        <span className="font-medium">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Disclaimer */}
                <div className="mt-12 bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-8 animate-fade-in">
                    <div className="flex items-start gap-4">
                        <AlertCircle className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-yellow-900 mb-3">Important Medical Disclaimer</h3>
                            <p className="text-yellow-900 leading-relaxed">
                                This information is for educational purposes only and should not be used as a substitute for professional medical advice,
                                diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may
                                have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of information you
                                have read here. In case of emergency, call your local emergency services immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
