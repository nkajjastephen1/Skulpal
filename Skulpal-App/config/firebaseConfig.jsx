// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcWSr3bPiz2yoJwE5oADG3ofgvgIzaO00",
  authDomain: "skulpal-d75b5.firebaseapp.com",
  projectId: "skulpal-d75b5",
  storageBucket: "skulpal-d75b5.firebasestorage.app",
  messagingSenderId: "487637904916",
  appId: "1:487637904916:web:74d529149fb0ccc8348101",
  measurementId: "G-JZX4BD1BRS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);