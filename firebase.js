// استيراد Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-storage.js";

// إعدادات Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDY0LP0OnB6HlmTd3XaY4-ks8aCT-2aZgs",
  authDomain: "poont-6411e.firebaseapp.com",
  projectId: "poont-6411e",
  storageBucket: "poont-6411e.firebasestorage.app",
  messagingSenderId: "82378050846",
  appId: "1:82378050846:web:5ae7cb79844b46a7d10d0f",
  measurementId: "G-NLZ632BV64"
};

// تشغيل Firebase
const app = initializeApp(firebaseConfig);

// الخدمات
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// تصدير المتغيرات
export { app, auth, db, storage };