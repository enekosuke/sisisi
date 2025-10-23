import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDYFstdCPRFdxeEdJN6vUVN435C6SVXtFs",
  authDomain: "refran-3720d.firebaseapp.com",
  projectId: "refran-3720d",
  storageBucket: "refran-3720d.firebasestorage.app",
  messagingSenderId: "589013429325",
  appId: "1:589013429325:web:7e17ee0b9b5c0ffc7cc004",
  measurementId: "G-QPGR3BLKJR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
