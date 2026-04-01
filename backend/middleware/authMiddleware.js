import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {
	let token;

	if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
		try {
			token = req.headers.authorization.split(" ")[1];

			const decoded = jwt.verify(token, process.env.JWT_SECRET);

			req.user = { id: decoded.id, role: decoded.role };
			next();
		} catch (err) {
			res.status(401).json({ message: "Acces non autorise: token invalide ou expire" });
		}
	}

	if (!token) {
		res.status(401).json({ message: "Acces non autorise: token manquant" });
	}
};

export { protect };
