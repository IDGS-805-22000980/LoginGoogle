// Copiar exactamente lo que Firebase te dé
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAQrS2bt8IRv0Kkxx3OKiqyfpXkDvOlqSk",
    authDomain: "login-f7d0a.firebaseapp.com",
    projectId: "login-f7d0a",
    storageBucket: "login-f7d0a.firebasestorage.app",
    messagingSenderId: "92781578626",
    appId: "1:92781578626:web:68762e8c22d0c88ccfa79b"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Autenticación
const auth = getAuth(app);

// Provider de Google (ESTE TE FALTABA)
const provider = new GoogleAuthProvider();

// Exportar ambos
export { auth, provider };
