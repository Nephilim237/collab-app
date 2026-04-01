import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const registerUser = async (req, res) => {
	const { name, email, password } = req.body;

	try {
		// Verifier que l'utilisateur n'existe pas
		const userExists = await User.findOne({ email });
		if (userExists) {
			return res.status(400).json({ message: "Cet utilisateur existe deja." });
		}

		// Hasher le mot de pass
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// Creer une instance du User
		const user = new User({
			name,
			email,
			password: hashedPassword,
		});

		// Sauvegarder l'user
		await user.save();

		// Reponse en cas de success
		res.status(201).json({
			token: generateToken(user._id, user.role),
			user: {
				_id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Erreur register: ", error);
		res.status(500).json({ message: "Erreur serveur", error: error.message });
	}
};

const loginUser = async (req, res) => {
	const { email, password } = req.body;

	try {
		// Recuperer l'utilisateur qui correspond a l'adresse email
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(400).json({ message: "Identifiants invalides" });
		}

		// Comparaison de mot de passe du formulaire et de la base de donnees
		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return res.status(400).json({ message: "Identifiants invalides" });
		}

		res.json({
			token: generateToken(user._id, user.role),
			user: {
				_id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error(error.message);
		res.status(500).send("Erreur du serveur lors de la connexion");
	}
};

export { registerUser, loginUser };
