import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8clTGwRXLg-EZKFNqkgfZhAK589AYWa0",
  authDomain: "chatbot-ai-532dd.firebaseapp.com",
  projectId: "chatbot-ai-532dd",
  storageBucket: "chatbot-ai-532dd.firebasestorage.app",
  messagingSenderId: "466725334839",
  appId: "1:466725334839:web:dc99ca7918b5e46f64f4b2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
