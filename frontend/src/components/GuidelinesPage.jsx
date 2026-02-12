import React from 'react';
import { Shield, Ambulance, Heart, Activity, Apple, Dumbbell, Brain, Moon, AlertOctagon, Phone, CheckCircle2, Clock } from 'lucide-react';

export default function GuidelinesPage() {
    const guidelineCategories = [
        {
            id: 1,
            title: 'Preventive Measures',
            icon: Shield,
            color: 'blue',
            gradient: 'from-blue-500 to-indigo-500',
            guidelines: [
                {
                    icon: Apple,
                    title: 'Heart-Healthy Diet',
                    items: [
                        'Mediterranean diet rich in omega-3 fatty acids',
                        'Reduce saturated fats and trans fats',
                        'Increase fiber intake (25-30g daily)',
                        'Limit sodium to <2,300mg per day',
                        'Eat colorful fruits and vegetables',
                        'Choose whole grains over refined'
                    ]
                },
                {
                    icon: Dumbbell,
                    title: 'Regular Physical Activity',
                    items: [
                        '150 minutes moderate aerobic exercise weekly',
                        '75 minutes vigorous activity alternative',
                        'Strength training 2+ days per week',
                        'Include flexibility and balance exercises',
                        'Break up prolonged sitting every hour',
                        'Gradual progression for beginners'
                    ]
                },
                {
                    icon: Brain,
                    title: 'Stress Management',
                    items: [
                        'Practice daily meditation (10-15 minutes)',
                        'Deep breathing exercises',
                        'Yoga or tai chi sessions',
                        'Maintain social connections',
                        'Engage in hobbies and relaxation',
                        'Seek professional help when needed'
                    ]
                },
                {
                    icon: Moon,
                    title: 'Quality Sleep',
                    items: [
                        'Aim for 7-9 hours nightly',
                        'Maintain consistent sleep schedule',
                        'Create dark, quiet sleep environment',
                        'Avoid screens 1 hour before bed',
                        'Limit caffeine after 2 PM',
                        'Address sleep disorders promptly'
                    ]
                }
            ]
        },
        {
            id: 2,
            title: 'Emergency Response',
            icon: Ambulance,
            color: 'red',
            gradient: 'from-red-500 to-rose-500',
            urgent: true,
            guidelines: [
                {
                    icon: AlertOctagon,
                    title: 'Heart Attack Warning Signs',
                    items: [
                        'Chest pain, pressure, or discomfort',
                        'Pain in arms, jaw, neck, or back',
                        'Shortness of breath',
                        'Cold sweats and nausea',
                        'Lightheadedness or fainting',
                        'Unusual fatigue (especially women)'
                    ]
                },
                {
                    icon: Phone,
                    title: 'Immediate Actions',
                    items: [
                        '☎️ Call 911 immediately - don\'t wait',
                        'Chew 325mg aspirin (if not allergic)',
                        'Stop all physical activity',
                        'Sit or lie in comfortable position',
                        'Loosen tight clothing',
                        'Stay calm and breathe slowly',
                        'Prepare list of medications',
                        'Unlock door for emergency responders'
                    ]
                },
                {
                    icon: Activity,
                    title: 'CPR Guidelines (if unresponsive)',
                    items: [
                        'Call 911 before starting CPR',
                        'Place on firm, flat surface',
                        'Hand position: center of chest',
                        'Compress 2 inches deep at 100-120/min',
                        'Allow full chest recoil',
                        'Use AED if available',
                        'Continue until help arrives'
                    ]
                }
            ]
        },
        {
            id: 3,
            title: 'Recovery & Management',
            icon: Heart,
            color: 'green',
            gradient: 'from-green-500 to-emerald-500',
            guidelines: [
                {
                    icon: CheckCircle2,
                    title: 'Post-Cardiac Event Care',
                    items: [
                        'Take all prescribed medications',
                        'Attend cardiac rehabilitation program',
                        'Regular follow-up appointments',
                        'Monitor blood pressure daily',
                        'Track weight and symptoms',
                        'Join support groups'
                    ]
                },
                {
                    icon: Clock,
                    title: 'Gradual Activity Resumption',
                    items: [
                        'Follow doctor\'s activity guidelines',
                        'Start with light walking',
                        'Gradually increase intensity',
                        'Monitor heart rate during exercise',
                        'Stop if experiencing symptoms',
                        'Avoid heavy lifting initially'
                    ]
                },
                {
                    icon: Heart,
                    title: 'Long-term Lifestyle',
                    items: [
                        'Complete smoking cessation',
                        'Limit alcohol (≤2 drinks/day men, ≤1 women)',
                        'Maintain healthy weight (BMI 18.5-24.9)',
                        'Control diabetes, blood pressure',
                        'Regular cholesterol monitoring',
                        'Annual influenza vaccination'
                    ]
                }
            ]
        }
    ];

    const getColorClasses = (color) => ({
        blue: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-900',
            icon: 'text-blue-600'
        },
        red: {
            bg: 'bg-red-50',
            border: 'border-red-200',
            text: 'text-red-900',
            icon: 'text-red-600'
        },
        green: {
            bg: 'bg-green-50',
            border: 'border-green-200',
            text: 'text-green-900',
            icon: 'text-green-600'
        }
    }[color]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-green-100 rounded-full mb-6">
                        <Heart className="w-6 h-6 text-green-600 animate-pulse" />
                        <span className="text-green-900 font-bold">Evidence-Based Cardiovascular Guidelines</span>
                    </div>
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Heart Health
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                            Guidelines
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Comprehensive recommendations for prevention, emergency response, and long-term cardiovascular wellness
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="glass-effect rounded-2xl p-6 text-center border-2 border-green-200">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">80%</div>
                        <p className="text-gray-600 font-medium">CVD can be prevented</p>
                    </div>
                    <div className="glass-effect rounded-2xl p-6 text-center border-2 border-blue-200">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">5 min</div>
                        <p className="text-gray-600 font-medium">Act fast during heart attack</p>
                    </div>
                    <div className="glass-effect rounded-2xl p-6 text-center border-2 border-purple-200">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">7-9 hrs</div>
                        <p className="text-gray-600 font-medium">Recommended sleep duration</p>
                    </div>
                </div>

                {/* Guideline Categories */}
                <div className="space-y-8">
                    {guidelineCategories.map((category, catIndex) => {
                        const colorClasses = getColorClasses(category.color);
                        return (
                            <div
                                key={category.id}
                                className="glass-effect rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-200/50"
                                style={{ animationDelay: `${catIndex * 0.1}s` }}
                            >
                                {/* Category Header */}
                                <div className={`p-6 bg-gradient-to-r ${category.gradient} text-white relative overflow-hidden`}>
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                                    <div className="relative flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                                                <category.icon className="w-9 h-9 text-white" />
                                            </div>
                                            <div>
                                                <h2 className="text-3xl font-bold mb-1">{category.title}</h2>
                                                {category.urgent && (
                                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                                                        <AlertOctagon className="w-4 h-4" />
                                                        Time-Critical Information
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Guidelines Content */}
                                <div className="p-8">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        {category.guidelines.map((guideline, guideIndex) => (
                                            <div
                                                key={guideIndex}
                                                className={`${colorClasses.bg} border-2 ${colorClasses.border} rounded-2xl p-6 hover:shadow-lg transition-shadow`}
                                            >
                                                <div className="flex items-center gap-3 mb-5">
                                                    <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm`}>
                                                        <guideline.icon className={`w-6 h-6 ${colorClasses.icon}`} />
                                                    </div>
                                                    <h3 className={`text-xl font-bold ${colorClasses.text}`}>
                                                        {guideline.title}
                                                    </h3>
                                                </div>
                                                <ul className="space-y-3">
                                                    {guideline.items.map((item, itemIndex) => (
                                                        <li
                                                            key={itemIndex}
                                                            className={`flex items-start gap-3 ${colorClasses.text}`}
                                                        >
                                                            <span className={`w-2 h-2 rounded-full ${colorClasses.icon} mt-2 flex-shrink-0`}></span>
                                                            <span className="text-sm font-medium leading-relaxed">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Emergency Contacts Section */}
                <div className="mt-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-3xl p-8 text-white animate-fade-in shadow-2xl">
                    <div className="flex items-start gap-6">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                            <Phone className="w-10 h-10 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-4">Emergency Contact Numbers</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                    <p className="text-white/80 text-sm mb-1">Emergency Services</p>
                                    <p className="text-3xl font-bold">911</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                    <p className="text-white/80 text-sm mb-1">Poison Control</p>
                                    <p className="text-2xl font-bold">1-800-222-1222</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                    <p className="text-white/80 text-sm mb-1">National Suicide Prevention</p>
                                    <p className="text-2xl font-bold">988</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resources Section */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-effect rounded-2xl p-6 border-2 border-blue-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Resources</h3>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                                <span className="text-sm font-medium">American Heart Association (heart.org)</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                                <span className="text-sm font-medium">CDC Heart Disease Prevention</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                                <span className="text-sm font-medium">National Heart, Lung, and Blood Institute</span>
                            </li>
                        </ul>
                    </div>

                    <div className="glass-effect rounded-2xl p-6 border-2 border-purple-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Important Reminders</h3>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                                <span className="text-sm font-medium">Consult healthcare provider before major changes</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                                <span className="text-sm font-medium">Know your family heart health history</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                                <span className="text-sm font-medium">Keep updated list of all medications</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-12 bg-amber-50 border-2 border-amber-200 rounded-3xl p-8">
                    <div className="flex items-start gap-4">
                        <AlertOctagon className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="text-xl font-bold text-amber-900 mb-3">Medical Disclaimer</h3>
                            <p className="text-amber-900 leading-relaxed">
                                These guidelines are for informational purposes and based on general medical recommendations. Individual health needs vary.
                                Always consult with qualified healthcare professionals for personalized medical advice, diagnosis, and treatment plans.
                                In emergency situations, call 911 immediately.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
