// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBiuULYR2aZ0kfQERw6PllyPzQJZXkisYE",
  authDomain: "webhence-bba0c.firebaseapp.com",
  projectId: "webhence-bba0c",
  storageBucket: "webhence-bba0c.firebasestorage.app",
  messagingSenderId: "595185414481",
  appId: "1:595185414481:web:d9ebe6e8671912b9ede370",
  measurementId: "G-SFC6TL3E4B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };