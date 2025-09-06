import axios from "../api"

const EmployeeService = {
  async getEmployeeHeads(id) {
    const response = await axios.get(`employee/list-head/${id}/`);
    return response.data;
  },
};

export default EmployeeService;
