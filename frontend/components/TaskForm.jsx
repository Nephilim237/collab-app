import React, { useState } from "react";
import taskService from "../services/taskService.js";

const TaskForm = ({ projectId, onTaskCreated, projectMembers = [] }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [priority, setPriority] = useState('medium');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(false);

        const taskData = {
            title, description, priority, dueDate: dueDate ? new Date(dueDate) : null, projectId, assignedTo: assignedTo || undefined,
        }

        try {
            const createdTask = await taskService.createTask(taskData);
            setTitle('');
            setAssignedTo('');
            setDescription('');
            setPriority('');
            setDueDate('');
            setSuccess('');

            onTaskCreated(createdTask);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 bg-green-100 shadowl-2xl rounde-lg mb-6">
            <form onSubmit={handleSubmit} className="task-form">
                <h3 className="text-xl font-semibold mb-5">Creer une nouvelle tache</h3>
                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">Tache creee avec success</p>}

                <div className="form-group">
                    <label htmlFor="" className="form-label">Titre *:</label>
                    <input type="text" className="form-input bg-dark-100 w-full"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex:. Acheter le materiel de peinture"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Description *:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Decrire la tache ... "
                        required
                        className="form-input bg-dark-100 w-full"
                    ></textarea>
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Priorite *:</label>
                    <select className="form-input bg-dark-100 w-full" value={priority}
                        onChange={(e) => setPriority(e.target.value)}>
                        <option value="low">Basse</option>
                        <option value="medium">Moyenne</option>
                        <option value="high">Haute</option>
                        <option value="urgent">Urgente</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Echeance *:</label>
                    <input type="date" className="form-input bg-dark-100 w-full"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        placeholder="Decrire la tache ... "
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Assigne a *:</label>
                    <select className="form-input bg-dark-100 w-full" value={assignedTo}
                        onChange={(e) => setAssignedTo(e.target.value)}>
                        <option value="">Non assigne</option>
                        {projectMembers && projectMembers.map((member) => (
                            <option value={member._id} key={member._id}>
                                {member.username}
                            </option>
                        ))}
                    </select>
                </div>

                <button className="btn btn-green" type="submit" disabled={loading || !title}>
                    {loading ? "Creation ..." : " Creer la tache"}
                </button>
            </form>
        </div>
    )
}

export default TaskForm;