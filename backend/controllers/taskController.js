import { Task } from "../models/Task.js";
import { Project } from "../models/Project.js";

export const createTask = async (req, res) => {
	const { title, description, status, priority, assignedTo, dueDate, projectId } = req.body;
	const createdBy = req.user.id;

	try {
		const project = await Project.findById(projectId);
		if (!project) {
			return res.status(404).json({ message: "Projet Non Trouve" });
		};

		const isMember = project.owner.equals(createdBy) || project.members.includes(createdBy);
		const isAdmin = req.user.role === "admin" || req.user.role === "project-manager";
		if (!isMember && !isAdmin) {
			return res.status(403).json({ message: `acces non autorise: Vous devez etre au moins PM.` });
		};

		const task = new Task({
			title,
			description,
			status,
			priority,
			project: projectId,
			assignedTo,
			dueDate,
			createdBy: createdBy,
		});

		const createdTask = await task.save();
		const populatedTask = await Task.findById(createdTask._id).populate("assignedTo", "name email").populate("createdBy", "name email");

		res.status(201).json(populatedTask);
	} catch (error) {
		console.error("Erreur detaillee: ", error.message);
		res.status(500).json({ message: "Erreur serveur lors de la creation de la tache" });
	}
};

export const getTasksByProject = async (req, res) => {
	const { projectId } = req.params;
	const userId = req.user.id;

	try {
		const project = await Project.findById(projectId);
		if (!project) {
			return res.status(404).json({ message: "projet non trouve" });
		};

		const isMember = project.owner.equals(userId) || project.members.includes(userId);
		const isAdmin = ["admin", "project-manager"].includes(req.user.role);

		if (!isMember && !isAdmin) {
			return res.status(403).json({ message: "Acces non autorise: Vous devez etre membre de ce projet." });
		};

		const tasks = await Task.find({ project: projectId })
			.populate("assignedTo", "name email")
			.populate("createdBy", "name email")
			.sort({ cretaedAt: -1 });

		res.status(200).json(tasks);
	} catch (error) {
		console.error(error.message);
		res.status(500).send("Erreur serveur lord de la recuperation des taches.");
	};
};

export const updateTask = async (req, res) => {
	const {title, description, status, priority, assignedTo, dueDate} = req.body;

	try {
		const task = await Task.findById(req.params.id);
		if(!task) {
			return res.status(404).json({message: "Tache non trouvee."});
		}

		//  Verifiant que l'utilisateur est membre du projet
		const project = await Project.findById(task.project);
		const isMember = project.owner.equals(req.user.id) || project.members.includes(req.user.id);
		const isAdmin = ['admin', 'project-manager'].includes(req.user.role);
		if(!isMember && !isAdmin) {
			return res.status(403).json({message: "Access non autorise."});
		}

		task.title = title || task.title;
		task.description = description || task.description;
		task.status = status || task.status;
		task.priority = priority || task.priority;
		task.assignedTo = assignedTo || task.assignedTo;
		task.dueDate = dueDate || task.dueDate;

		const update = await task.save();
		const populated = await Task.findById(update._id)
			.populate("assignedTo", 'name email role')
			.populate('createdBy', 'name email role');

		res.json(populated);
	} catch(error) {
		console.error(error);
		res.status(500).json({message: "Erreur serveur lors de la mise a jour de la tache."});
	}
};

export const deleteTask = async (req, res) => {
	try {
		const task = await Task.findById(req.params.id);
		if(!task) {
			return res.status(404).json({message: "Tache non trouvee"});
		}

		// Seuls le proprio et les admins peuvent supprimer une tache
		const project = await Project.findById(task.project);
		const isOwner = project.owner.equals(req.params.id);
		const isAdmin = ['admin', 'project-manager'].includes(req.user.role);
		if(!isOwner && !isAdmin) {
			return res.status(403).json({message: "Acces non autorise"});
		}

		await task.deleteOne();
		res.status(200).json({message: "Tache supprimee avec success"});
	} catch(error) {
		console.error(error);
		res.status(500).json({message: "Erreur serveur lors de la suppression de la tache."});
	}
};
