import axios from 'axios';

const API_URL = "http://localhost:5000/api/auth";

const register = async (name, email, password, password2) => {
    try {
        // POST avec Axios: (URL, Body)
        const response = await axios.post(`${API_URL}/register`, {
            name, email, password, password2
        });

        const {token, user} = response.data;

        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);

        return {token, user};
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Echec service inscription');
    }
};

const login = async (email, password) => {
    return fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password}),
    }).then(response => {
        if(!response.ok) {
            return response.json().then(error => {
                throw new Error(error.message || "Echec lors de la connexion");
            })
        }

        return response.json();
    }).then(data => {
        // Stocker les info de l'utilisateur connecte recemment
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);

        return data;
    })
};

const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};

const getCurrentUser = () => {
    try {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.log(error.message);
        return null;
    }
};

export default {register, login, logout, getCurrentUser};