import { signOut } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { useNavigate } from "react-router-dom";
import "../static/Home.css";

export default function Home() {
    const navigate = useNavigate();

    const salir = async () => {
        await signOut(auth);
        navigate("/login");
    };

    return (
<div class="home-container">
    <div class="header">
        <h1>Bienvenido</h1>
        <button class="logout-btn" onClick={salir}>Cerrar sesión</button>
    </div>
    
    <div class="info-section">
        <p>Has iniciado sesión correctamente.</p>
        <p>Tu nombre de usuario es: <span class="email-highlight">{auth.currentUser.email}</span></p>
    </div>
</div>
    );
}
