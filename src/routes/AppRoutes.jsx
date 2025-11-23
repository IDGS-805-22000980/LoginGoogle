import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/Login";
import Home from "../components/Home";
import PrivateRoute from "../components/RutaPrivada";
import RutaPublica from "../components/RutaPublica";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            {/* Login SOLO si NO hay sesión */}
            <Route
                path="/login"
                element={
                    <RutaPublica>
                        <Login />
                    </RutaPublica>
                }
            />
            {/* Ruta privada */}
            <Route
                path="/home"
                element={
                    <PrivateRoute>
                        <Home />
                    </PrivateRoute>
                }
            />
            {/* 404 */}
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
}
