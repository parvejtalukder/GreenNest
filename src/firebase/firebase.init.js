// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBL4BRDQ80o8O_Bx2keTYTbx0bAR3WryKY",
  authDomain: "greennest-b6003.firebaseapp.com",
  projectId: "greennest-b6003",
  storageBucket: "greennest-b6003.firebasestorage.app",
  messagingSenderId: "617480718501",
  appId: "1:617480718501:web:c48e346765dfc6c67be54c",
  measurementId: "G-P796J2QMN7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);