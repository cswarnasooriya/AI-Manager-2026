
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// FIX: Import getFirestore and getStorage to initialize and export db and storage.
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvRUjehHXKYSf2llaLDUhkiyGWorxcwlM",
  authDomain: "warna-coding.firebaseapp.com",
  projectId: "warna-coding",
  storageBucket: "warna-coding.firebasestorage.app",
  messagingSenderId: "31335826619",
  appId: "1:31335826619:web:09a761388558fa0e38159e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// FIX: Initialize and export Firestore database and Storage.
export const db = getFirestore(app);
export const storage = getStorage(app);
