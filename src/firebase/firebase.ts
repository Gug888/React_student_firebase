// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyvSZ8uS6QIxol6fPLd8bxwHdOHV99hZU",
  authDomain: "firstproject-b73d4.firebaseapp.com",
  projectId: "firstproject-b73d4",
  storageBucket: "firstproject-b73d4.appspot.com",
  messagingSenderId: "1068063731699",
  appId: "1:1068063731699:web:52395a9ffd5d7510d8ec86",
  measurementId: "G-HF60B2J1WY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db=getFirestore(app)