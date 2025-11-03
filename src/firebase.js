// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAAY5SMWJDqrSg96vhsCG4JfrjnITIsrB4",
    authDomain: "vendas-8dd84.firebaseapp.com",
    projectId: "vendas-8dd84",
    storageBucket: "vendas-8dd84.firebasestorage.app",
    messagingSenderId: "775654858309",
    appId: "1:775654858309:web:ada74f15c97a3d2d00cd2c",
    measurementId: "G-G525F9LBBY"
  };
  
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
const auth = getAuth(app);

//Provedor Google
const googleProvider = new GoogleAuthProvider();

//Função logion popup
async function signInWithGooglePopup() {
try{
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
} 
catch (error){
    throw error;
}
}

//funçao logout 
async function logout() {
    await signOut(auth);
    
}
export {auth, googleProvider, signInWithGooglePopup, logout};