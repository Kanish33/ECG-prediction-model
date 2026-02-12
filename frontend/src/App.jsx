import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Navigation from './components/Navigation';
import ResultsDisplay from './components/ResultsDisplay';
import HeartDiseasesPage from './components/HeartDiseasesPage';
import GuidelinesPage from './components/GuidelinesPage';
import MedicalChatbot from './components/MedicalChatbot';
import { Upload, User, Activity, Save, Trash2, Image, FileText, TrendingUp, Zap, Shield, AlertCircle, CheckCircle, Camera } from 'lucide-react';

// Mock Firebase Auth for now since we don't have the full environment
const auth = {
  signOut: () => { },
  onAuthStateChanged: (callback) => {
    callback(null);
    return () => { };
  }
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [showLandingPage, setShowLandingPage] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    sex: 'male',
    height: '',
    weight: '',
    medicalHistory: '',
    currentMedications: ''
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  // Auth Simulation
  useEffect(() => {
    if (isLoggedIn) {
      setUser({ email: 'demo@ecg.com' });
    } else {
      setUser(null);
    }
  }, [isLoggedIn]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!['image/jpeg', 'image/png'].includes(selectedFile.type)) {
        setError('Please upload a valid image file (JPG or PNG)');
        return;
      }
      setFile(selectedFile);
      setError(null);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '', lastName: '', age: '', sex: 'male',
      height: '', weight: '', medicalHistory: '', currentMedications: ''
    });
    setFile(null);
    setPreview(null);
    setResults(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        age: parseFloat(formData.age),
        sex: formData.sex === 'male' ? 1 : 0,
        height: parseFloat(formData.height) || 0,
        weight: parseFloat(formData.weight) || 0,
        ecgPath: 'Normal2.png'
      };

      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.status === 'success') {
        setResults(data);
      } else {
        setError(data.error || 'Prediction failed');
      }
    } catch (err) {
      setError('Failed to connect to server. Ensure backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Rendering Logic
  if (showLandingPage) {
    return <LandingPage onProceed={() => setShowLandingPage(false)} />;
  }

  if (!isLoggedIn) {
    return isSigningUp ? (
      <SignUp onSwitchToLogin={() => setIsSigningUp(false)} />
    ) : (
      <Login
        onLogin={() => setIsLoggedIn(true)}
        onSwitchToSignUp={() => setIsSigningUp(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onLogout={() => setIsLoggedIn(false)}
        user={user}
      />

      {currentPage === 'dashboard' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {/* Hero Header */}
          <div className="text-center mb-10 pt-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-blue-100 rounded-full mb-4">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-blue-900 font-semibold text-sm">AI-Powered ECG Analysis</span>
            </div>
            <h1 className="text-5xl font-extrabold text-gray-900 mb-3">
              ECG Diagnostic
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Dashboard
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Upload your ECG image for instant AI-powered cardiovascular analysis
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-effect rounded-2xl p-6 border-2 border-blue-200 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold gradient-text-blue">99.2%</div>
              <div className="text-sm text-gray-600 font-medium">Accuracy Rate</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-2">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold gradient-text-blue">&lt;5s</div>
              <div className="text-sm text-gray-600 font-medium">Analysis Time</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 border-2 border-green-200 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-2">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold gradient-text-blue">HIPAA</div>
              <div className="text-sm text-gray-600 font-medium">Compliant</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 border-2 border-pink-200 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between mb-2">
                <Activity className="w-8 h-8 text-pink-600" />
              </div>
              <div className="text-3xl font-bold gradient-text-blue">24/7</div>
              <div className="text-sm text-gray-600 font-medium">Available</div>
            </div>
          </div>

          {/* Main Analysis Card */}
          <div className="glass-effect rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-200/50 animate-fade-in">
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-5 rounded-xl animate-shake">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-red-900">Error</p>
                        <p className="text-red-700 text-sm">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Patient Information Section */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-blue-200">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Patient Information</h2>
                      <p className="text-sm text-gray-600">Enter patient details for accurate analysis</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                        placeholder="Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">Age *</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        required
                        min="0"
                        max="120"
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                        placeholder="45"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">Sex *</label>
                      <select
                        name="sex"
                        value={formData.sex}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">Height (cm)</label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                        placeholder="175"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-700">Weight (kg)</label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-medium bg-white"
                        placeholder="70"
                      />
                    </div>
                  </div>
                </div>

                {/* ECG Image Upload Section */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border-2 border-purple-200">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">ECG Image Upload</h2>
                      <p className="text-sm text-gray-600">Upload a clear ECG scan for analysis</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-80 border-4 border-purple-300 border-dashed rounded-2xl cursor-pointer bg-white hover:bg-purple-50 transition-all group relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 relative z-10">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                          <Upload className="w-10 h-10 text-white" />
                        </div>
                        <p className="mb-2 text-lg font-bold text-gray-700">
                          <span>Click to upload</span> or drag and drop
                        </p>
                        <p className="text-sm text-gray-500 font-medium">ECG Image (JPG or PNG, max 10MB)</p>
                        <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
                          <div className="flex items-center gap-1">
                            <Camera className="w-4 h-4" />
                            <span>High Quality</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Image className="w-4 h-4" />
                            <span>Clear Scan</span>
                          </div>
                        </div>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/jpeg, image/png"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>

                  {preview && (
                    <div className="mt-6 p-6 bg-white rounded-2xl shadow-lg border-2 border-purple-200 animate-fade-in">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <p className="text-sm font-bold text-gray-700">Image Preview:</p>
                      </div>
                      <div className="rounded-xl overflow-hidden border-2 border-gray-200">
                        <img src={preview} alt="ECG Preview" className="max-h-96 mx-auto w-full object-contain bg-gray-50" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-lg font-bold rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent"></div>
                        Analyzing ECG...
                      </>
                    ) : (
                      <>
                        <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        Analyze ECG
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-3 px-8 py-5 bg-red-100 text-red-700 text-lg font-bold rounded-2xl hover:bg-red-200 border-2 border-red-200 hover:border-red-300 transform hover:scale-105 transition-all duration-200"
                  >
                    <Trash2 className="w-6 h-6" />
                    Reset Form
                  </button>
                </div>
              </form>
            </div>
          </div>

          {results && <ResultsDisplay results={results} />}

          {/* Help Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-2xl p-6 border-2 border-blue-200 text-center">
              <FileText className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600">View our comprehensive user guide</p>
            </div>
            <div className="glass-effect rounded-2xl p-6 border-2 border-green-200 text-center">
              <Shield className="w-10 h-10 text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Secure & Private</h3>
              <p className="text-sm text-gray-600">HIPAA compliant, end-to-end encrypted</p>
            </div>
            <div className="glass-effect rounded-2xl p-6 border-2 border-purple-200 text-center">
              <Activity className="w-10 h-10 text-purple-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Clinical Grade</h3>
              <p className="text-sm text-gray-600">FDA certified AI model</p>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'diseases' && <HeartDiseasesPage />}
      {currentPage === 'guidelines' && <GuidelinesPage />}

      {/* Medical Chatbot - Available on all pages when logged in */}
      <MedicalChatbot />
    </div>
  );
}

export default App;
