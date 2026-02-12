// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAB82NPeB_bmoDbwYmzGuMCb1Qy94nzvJo",
    authDomain: "cvd-diagnostic.firebaseapp.com",
    projectId: "cvd-diagnostic",
    storageBucket: "cvd-diagnostic.firebasestorage.app",
    messagingSenderId: "31661861996",
    appId: "1:31661861996:web:dc08f66f5450a2052afc49",
    measurementId: "G-Y748GGHMZW"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();