import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({element: Element}) => {
    const {isAuthenticated, loading} = useAuth();

    if(loading) {
        return <div>Chargement ...</div>;
    }

    if(isAuthenticated) {
        return Element;
    }

    // Si pas authentifie, on redirige sur login
    return <Navigate to="/login" replace />
}

export default ProtectedRoute;