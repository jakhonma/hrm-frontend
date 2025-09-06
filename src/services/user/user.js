import axios from "../api"

const EmployeeService = {
  async getEmployeeHeads() {
    const response = await axios.get(`employee/list-head/`);
    return response.data;
  },
};

export default EmployeeService;
