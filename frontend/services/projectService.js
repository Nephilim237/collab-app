import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

const getAuthHeaders = () => {
	const token = localStorage.getItem("token");

	return {
		headers: {
			authorization: token ? `Bearer ${token}` : "",
		},
	};
};

const createProject = async (projectData) => {
	try {
		const response = await axios.post(API_URL, projectData, getAuthHeaders());

		return response.data;
	} catch (err) {
		throw new Error(err.response?.data?.message || "Erreur lors de la cration du projet");
	}
};

const getProjects = async ()=> {
	try {
		const response = await axios.get(API_URL, getAuthHeaders());

		return response.data;
	} catch(err) {
		throw new Error(err.response?.data?.message || "Erreur lors de la recuperation des projets.");
	}
}

export default { createProject, getProjects };
