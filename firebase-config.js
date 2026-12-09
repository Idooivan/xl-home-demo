
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC9oVRRwvZyuE2AFUz4bW4t06GoOTNeJnM",
  authDomain: "xl-home-website-admin.firebaseapp.com",
  projectId: "xl-home-website-admin",
  storageBucket: "xl-home-website-admin.firebasestorage.app",
  messagingSenderId: "377022733829",
  appId: "1:377022733829:web:f5ecc6c9701b646708866c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };
