// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-tkl2rpmuvfG5ZAO_yg_iuRKyozKs-YU",
  authDomain: "molvision-auth.firebaseapp.com",
  projectId: "molvision-auth",
  storageBucket: "molvision-auth.appspot.com",
  messagingSenderId: "675559833818",
  appId: "1:675559833818:web:e4659172a83a3eaaa4a5e3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
