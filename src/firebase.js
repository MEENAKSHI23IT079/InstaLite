import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCKwAG7lMVyf5jGQcg5H1yXpojnmg8KsKQ",
  authDomain: "instalite-3abb3.firebaseapp.com",
  projectId: "instalite-3abb3",
  storageBucket: "instalite-3abb3.firebasestorage.app",
  messagingSenderId: "551593266183",
  appId: "1:551593266183:web:cedea9b4ec66582b4eeea2"
};

const app = initializeApp( firebaseConfig );

export const auth = getAuth( app );
export const storage = getStorage( app );
export const db = getFirestore( app );