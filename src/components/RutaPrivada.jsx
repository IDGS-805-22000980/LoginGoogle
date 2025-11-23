import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
    const [user, setUser] = useState(undefined);
    const [alertShown, setAlertShown] = useState(false);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, u => setUser(u));
        return () => unsub();
    }, []);

    if (user === undefined) return <p>Cargando...</p>;

    // Si no hay usuario, mostramos la alerta UNA sola vez
    if (!user) {
        if (!alertShown) {
            alert("La página no está disponible. Debes iniciar sesión.");
            setAlertShown(true);
        }
        return <Navigate to="/login" />;
    }

    return children;
}
