import { Project } from "../models/Project.js";

export const createProject = async (req, res) => {
    const {title, description, dueDate, members} = req.body;

    try {
        const newProject = new Project({
            title, description, dueDate, 
            members: [req.user.id, ...(members || [])], 
            owner: req.user.id, // L'id vient du middleware 'protect'
        })

        const project = await newProject.save();
        const populatedProject = await Project.findById(project._id).populate('owner', "name email role").populate('members', 'name email role');
        res.status(201).json(populatedProject);
    } catch(err) {
        console.error(error);
        res.status(500).json({message: "Erreur du serveur lors de la creation du projet en backend."})
    }
}

export const getProjects = async (req, res) => {
    const userRole = req.user.role;
    const userId = req.user.id;

    let filter = {};

    if(userRole !== 'admin' && userRole !== 'project-manager') {
        filter = {
            $or: [{owner: userId}, {members: userId}],
        };
    }

    try {
        const projects = await Project.find(filter).sort({createdAt: -1}).populate("owner", 'name email role').populate('members', 'name email role');

        res.json(projects);
    } catch(err) {
        console.error(err.message);
        res.status(500).send("Erreur du serveur lors de la recuperation des projets");
    }
}