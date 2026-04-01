import axios from 'axios';

const API_URL = "http://localhost:5000/api/tasks";

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: token ? `Bearer ${token}` : '',
        }
    }
};

const createTask = async (taskData) => {
    try {
        const response = await axios.post(API_URL, taskData, getAuthHeaders());
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error ('Erreur serveur lors de la creation de la tache');
    }
};

const getTasksbyProject = async (projectId) => {
    try {
        const response = await axios.get(`${API_URL}/project/${projectId}`, getAuthHeaders());
        return response.data;
    }catch (error) {
        throw error.response ? error.response.data : new Error('Erreur lors de la recuperation des taches.');
    }
};

const updateTask = async(id, data) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, data, getAuthHeaders());
        return response.data;
    } catch(error) {
        throw error.response ? error.response.data : new Error(":Erreur lors de la mise a jour du projet.");
    }
};

const deleteTask = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
        return response.data;
    }catch(error) {
        throw error.response ? error.response.data : new Error ("Erreur lors de la suppression de la tache.");
    }
};

export default {
    createTask,
    getTasksbyProject, updateTask, deleteTask
};