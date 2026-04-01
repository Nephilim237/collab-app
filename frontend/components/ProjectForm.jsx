import React, { useState } from "react";
import projectService from "../services/projectService";

const ProjectForm = ({ onProjectCreated }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const newProject = await projectService.createProject({ title, description });

            setTitle("");
            setDescription("");

            // notifier le parent que le projet a ete cree
            onProjectCreated(newProject);
        } catch (err) {
            setMessage(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-4 bg-green-100 shadow-2xl rounded-lg">
            <h3 className="text-xl font-semibold mb-5">Creer un nouveau projet</h3>

            {message && <p className="error-message">{message}</p>}

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <input className="form-input w-full bg-dark-100" type="text" placeholder="Titre du projet (EX. Securite Commune de la ville." onChange={(e) =>setTitle(e.target.value)} value={title} required/>
                </div>
                <div className="mb-4">
                    <textarea className="form-input w-full bg-dark-100" placeholder="Description du projet" onChange={(e) => setDescription(e.target.value)} value={description}></textarea>
                </div>

                <button className="btn bg-green-600 hover:bg-green-400 text-white transition duration-200 disabled:opacity-50" disabled={loading || !title}>
                    {loading ? "Creation ..." : "Creer le projet" }
                </button>
            </form>
        </div>

    )
}

export default ProjectForm;