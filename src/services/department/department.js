import axios from "../api"

const DeparmentService = {
    async createDepartment(values){
        const response = await axios.post("department/create/", values, {
        headers: {
            "Content-Type": "application/json",
            // Agar JWT token ishlatsa:
            // Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response
    },
    async updateDepartment(department_id, values){
        const response = await axios.put(`department/edit/${department_id}/`, values, {
        headers: {
            "Content-Type": "application/json",
            // Agar JWT token ishlatsa:
            // Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });
        return response.data
    },
    async getDeparments() {
        const response = await axios.get(`department/list/`);
        return response.data;
    },
    async getDeparment(id) {
        const response = await axios.get(`department/retrieve/${id}/`);
        return response.data;
    },
    async deleteDepartment(id){
        const response = await axios.delete(`department/delete/${id}/`)
        return response
    }
};

export default DeparmentService;
