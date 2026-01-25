import { useState } from "react";
import {useNavigate, Link} from 'react-router-dom';
import authService from "../services/authService";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // Connecter l'user
            const data = await authService.login(email, password);

            // Si connexion reussie, rediriger vers tableau de bord
            navigate('/dashboard');
        } catch(error) {
            setError(error.message || "Erreur lors de la connexion Login.jsx");
        }
    };

    return (
		<div className="container-lg min-h-screen bg-white flex items-center justify-center px-4">
			<div className="max-w-md bg-green-100 rounded-2xl shadow-2xl p-8">
				<h2 className="text-3xl font-bold text-center mb-8">Connexion</h2>

				{error && <div className="error-message">{error}</div>}
				<form action="" onSubmit={handleLogin} className="space-y-6">
					<input
						type="email"
						placeholder="Ex. name@domain.com"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="form-input w-full"
						required
					/>
					<input
						type="password"
						placeholder="Mot de passe"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="form-input w-full"
						required
					/>

					<button type="submit" className="btn btn-green w-full">
						Se Connecter
					</button>
				</form>
			</div>
		</div>

    )
}