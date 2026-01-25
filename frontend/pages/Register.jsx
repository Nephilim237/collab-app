import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import authService from "../services/authService";

export default function Register() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [password2, setPassword2] = useState("");
	const [message, setMessage] = useState("");
	const navigate = useNavigate();

	const handleRegister = async (e) => {
		e.preventDefault();
		setMessage("");

		if (password !== password2) {
			return setMessage("Les mots de passes ne correspondent pas.");
		}

		if (password.length < 8) {
			return setMessage("Le mot de passe doit avoir au moins 8 caracteres.");
		}

		try {
			await authService.register(name, email, password, password2);

			// Si inscription OK, redirection vers login
			navigate("/login");
		} catch (error) {
			setMessage(error.message || "Erreur lors de l'inscription.");
		}
	};

	return (
		<div className="container-lg min-h-screen bg-white flex items-center justify-center px-4">
			<div className="max-w-md bg-green-100 rounded-2xl shadow-2xl p-8">
				<h2 className="text-3xl font-bold text-center mb-8">Creer un compte</h2>

				{message && <div className="error-message">{message}</div>}
				<form action="" onSubmit={handleRegister} className="space-y-6">
					<input
						type="text"
						placeholder="Nom Complet"
						value={name}
						onChange={(e) => setName(e.target.value)}
						className="form-input w-full"
						required
					/>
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
					<input
						type="password"
						placeholder="Confirmer le mot de passe"
						value={password2}
						onChange={(e) => setPassword2(e.target.value)}
						className="form-input w-full"
						required
					/>

					<button type="submit" className="btn btn-green w-full">
						S'inscrire
					</button>
				</form>
			</div>
		</div>
	);
}
