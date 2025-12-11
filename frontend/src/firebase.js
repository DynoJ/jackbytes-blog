// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for other Firebase products you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvpFA6aFHuf1cdcCFIq2nXVKLsbUvIlZE",
  authDomain: "jackbytes-9864b.firebaseapp.com",
  projectId: "jackbytes-9864b",
  storageBucket: "jackbytes-9864b.firebasestorage.app",
  messagingSenderId: "1001299240608",
  appId: "1:1001299240608:web:92fd7909fd788345e50bc5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export it
export const auth = getAuth(app);

// You can export the app if needed elsewhere
export default app;
