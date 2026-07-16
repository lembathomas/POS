import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBnPGofRaeg7VZFUGDXya9rckFmU1gimNM",
  authDomain: "gen-lang-client-0260441032.firebaseapp.com",
  projectId: "gen-lang-client-0260441032",
  storageBucket: "gen-lang-client-0260441032.firebasestorage.app",
  messagingSenderId: "183073050429",
  appId: "1:183073050429:web:fe03f7721ff675919cbf54",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-nexuspos-1f73fc97-5a25-4f82-9227-e132861ebd36");
export const auth = getAuth(app);
