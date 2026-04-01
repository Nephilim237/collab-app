import React, { useEffect, useState } from "react";
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from "react-router-dom";
import projectService from "../services/projectService";
import ProjectForm from "../components/ProjectForm";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    }
    const fetchProjects = async () => {
        try {
            const data = await projectService.getProjects();

            setProjects(data);
            setMessage(null);
        } catch (err) {
            setMessage(err.message);
            // En ca de token invalide on deconnecte l'utilisateur
            if (err.message.includes("Acces non autorise")) {
                handleLogout();
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleProjectCreated = (newProject) => {
        setProjects([newProject, ...projects])
    };

    if (loading) {
        return <div className="p-8">Chargement du tableau de bord...</div>
    }

    return (
        <div className="p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Bienvenue, {user ? user.name : "Utilisateur"}!</h1>
                <button onClick={handleLogout} className="btn bg-red-600 px-5 text-white rounded-full hover:bg-red-400">Deconnexion</button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <ProjectForm onProjectCreated={handleProjectCreated} />
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-2xl font-semibold mb-4">Vos projets</h2>
                    {message && <p className="error-message">{message}</p>}

                    {projects.length === 0 && !loading && !message ? (
                        <p className="text-gray-500">Aucun projet trouve. Creez en un pour commencer.</p>
                    ) : (
                        <div className="space-y=4">
                            {projects.map((project) => (
                                <div className="card hover:bg-green-100 transition duration-300" key={project._id}>
                                    <Link to={`/projects/${project._id}`} key={project._id}>
                                        <h3 className="card-title">{project.title}</h3>
                                        <p className="text-gray-600 text-sm">{project.description}</p>
                                        <p className="card-muted">Cree le : {new Date(project.createdAt).toLocaleDateString()} Par {project.owner.name} | Nombre de participant(s): {" "} {project.members.length}</p>
                                    </Link>

                                </div>
                            ))}
                        </div>
                    )

                    }
                </div>
            </div>
        </div>
    )
};

export default Dashboard;