import { IoTrashOutline } from "react-icons/io5";
import { GrEdit } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import DeparmentService from "../../services/department/department";
import { handleGetDepartment } from "../../features/department/departmentSlice";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DepartmentModal from "../../components/deaprtment/DepartmentModal";


function Department() {
    
  const dispatch = useDispatch()
  const {departments} = useSelector(state => state.department)
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setSelectedDepartment(null);
    setIsModalOpen(true);
  }
  const closeModal = () => setIsModalOpen(false);

  // const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const openEditModal = (department) => {
    setSelectedDepartment(department);
    // setIsEditOpen(true);
    setIsModalOpen(true);
  };
  const closeEditModal = () => {
    setSelectedDepartment(null);
    // setIsEditOpen(false);
  };

  const getDepartmentsData = async () => {
    try {
      const response = await DeparmentService.getDeparments()
      dispatch(handleGetDepartment(response));
      console.log(response, "response");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteDepartment = async (id) => {
    try {
      const response = await DeparmentService.deleteDepartment(id)
      getDepartmentsData()
      
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(() => {
    getDepartmentsData();
  }, []);

    return ( 
        <div className="">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-700">
          Bo'limlar
          <span className="text-gray-500 text-sm ml-3">
            Miqdor-
          </span>
        </h1>
        <button onClick={openModal}  command="show-modal" commandfor="drawer" className="btn text-white px-4 py-2 mt-1 rounded-full">
          Yangisini qo'shish
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-1 flex-wrap mb-6">
        <select className="border rounded-lg px-4 py-1 bg-white text-gray-700 text-[15px] outline-none">
          <option className="bg-gray-300">Faol Tashkilotlar</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-1 bg-white text-gray-700 outline-none text-[15px]">
          <option>Kunlar</option>
        </select>
        <input
          type="date"
          className="border rounded-lg px-3 py-1 bg-white text-gray-700 outline-none [appearance:none] relative [&::-webkit-calendar-picker-indicator]:invert text-[15px]"
          placeholder="Boshlanish sanasi"
        />
        <input 
            type="date" 
            className="border rounded-lg px-3 py-1 bg-white text-gray-700 outline-none [appearance:none] relative [&::-webkit-calendar-picker-indicator]:invert text-[15px]"
        />
      </div>

      {/* Table */}
      <div className=" overflow-">
      <div className="w-full text-gray-700">
        <div className=" text-gray-900">
          <ul className="flex justify-between w-full">
            <li className="p-3 text-left font-medium w-[19%] text-gray-700">Bo'limlar</li>
            <li className="p-3 text-left font-medium w-[14%] text-gray-700">Rahbari</li>
            <li className="p-3 text-left font-medium w-[10%] text-gray-700">Xodimlar soni</li>
            <li className="p-3 text-left font-medium w-[11%] text-gray-700">Max xodimlar soni</li>
            <li className="p-3 text-left font-medium w-[12%] text-gray-700">Bosh ish o'rni</li>
            <li className="p-3 text-left font-medium w-[8%] text-gray-700">KPI(%)</li>
            <li className="p-3 text-left font-medium w-[10%] text-gray-700">Holat</li>
            <li className="p-3 text-left font-medium w-[10%] text-gray-700">Sana</li>
            <li className="p-3 text-left font-medium w-[5%] text-gray-700">Amallar</li>
          </ul>
        </div>
        <div>
          {departments.map((item, index) => (
            <ul
              className="flex justify-between items-center w-full border bg-white hover:bg-slate-100 duration-300 shadow my-3 rounded-xl"
              key={item.id}
            //   className="border hover:bg-gray-100 transition-colors py-1"
            >
              <li key={item.id} className="p-3 w-[19%] flex justify-start items-center gap-4">
                <span className="text-gray-400">{index + 1}.</span> 
                <Link to={`/department/${item.id}`}>
                  <span className="link link-hover font-medium">{item.name}</span>
                </Link>
                
              </li>
              <li className="p-3 w-[14%]">{item.head&&`${item.head.first_name} ${item.head.last_name}`}</li>
              <li className="p-3 w-[10%]">{item.employee_count}</li>
              <li className="p-3 w-[11%]">{item.max_employee}</li>
              <li className="p-3 w-[12%]">{item.free_slots}</li>
              <li className="p-3 w-[8%]">35 %</li>
              <li className="p-3 w-[10%]">Foal {item.is_active?"":"emas"}</li>
              <li className="p-3 w-[10%]">2025-03-10</li>
              <li className="p-3 w-[5%]">
                {/* <button className="p-1 rounded hover:bg-gray-200">⋮</button> */}
                <div className="dropdown dropdown-left bg-transparent rounded-lg hover:bg-gray-200">
                  <div tabIndex={0} role="button" className="btn bg-transparent border-none shadow-none text-gray-600 text-right">⋮</div>
                  <ul tabIndex={0} className="dropdown-content bg-slate-200 text-gray-700 rounded-xl z-1 w-28 py-1 shadow-xl border border-gray-200 mr-1">
                    <li onClick={() => openEditModal(item)} className="flex items-center justify-start gap-3 hover:bg-slate-300 p-1 cursor-pointer"><GrEdit size={16} className="ml-3" fill="#363434"/><span className="text-md">Edit</span></li>
                    <li onClick={() => deleteDepartment(item.id)} className="flex items-center justify-start gap-3 hover:bg-slate-300 p-1 cursor-pointer"><IoTrashOutline size={16} className="ml-3" stroke="#424242" fill="white"/><span className="text-md">Delete</span></li>
                  </ul>
                </div>
              </li>
            </ul>
          ))}
        </div>
          <DepartmentModal
            isOpen={isModalOpen}
            onClose={closeModal}
            department={selectedDepartment}
            refresh={getDepartmentsData}
          />

  </div>
</div>


    </div>
    );
}

export default Department;