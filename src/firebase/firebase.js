import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBdIxTOkSIHCwXjupNtJuF1IS_0_5eORcw",
  authDomain: "olx-app-d85bb.firebaseapp.com",
  projectId: "olx-app-d85bb",
  storageBucket: "olx-app-d85bb.firebasestorage.app",
  messagingSenderId: "184301300375",
  appId: "1:184301300375:web:cec10c9e4cc9d2c1f3d7d2",
  measurementId: "G-7R71NME34Z"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);


export const db = getFirestore(app);