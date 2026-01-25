import { createContext, useState } from "react";
import authService from '../services/authService';

// Creer le contexte
export const AuthContext = createContext();

// Creation du provider
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(authService.getCurrentUser);
    const [loading, setLoading] = useState(false);

    // Fonction pour gerer l'inscription
    const register = async (name, email, password) => {
        setLoading(true);
        try {
            const data = await authService.register(name, email, password);
            setUser(data.user);
            setLoading(false);

            return data.user;
        } catch(error) {
            setLoading(false);
            throw error;
        }
    };

    // Creation d'un objet partage par le contexte
    const contextValue = {
        user,
        loading,
        register,
    }

    return  (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};