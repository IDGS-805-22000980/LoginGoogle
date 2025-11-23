import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/firebaseConfig";
import { useNavigate } from "react-router-dom";
import "../static/Login.css";

export default function Login() {
    const navigate = useNavigate();

    const loginGoogle = async () => {
        await signInWithPopup(auth, provider);
        navigate("/home");
    };

    return (
        <div>
            <h1>Iniciar sesión</h1>
            <button onClick={loginGoogle}>Entrar con Google</button>
        </div>
    );
}
