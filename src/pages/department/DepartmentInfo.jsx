import { useEffect, useState } from "react";
import { FaRegTrashAlt, FaRegEdit, FaRegEnvelope, FaPlus } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { handleSingleDepartment } from "../../features/department/departmentSlice";
import DeparmentService from "../../services/department/department";

function DepartmentInfo() {
    const [activeTab, setActiveTab] = useState("employee");
    const dispatch = useDispatch()
    const {department} = useSelector(state => state.department)
    const {id} = useParams()

    const getDepartmentData = async () => {
        try {
        const response = await DeparmentService.getDeparment(id)
        dispatch(handleSingleDepartment(response));
        console.log(response, "response");
        } catch (error) {
        console.log(error);
        }
    };

    useEffect(() => {
        getDepartmentData();
    }, []);

    const studentList = [
        { id: 1, name: "Jahongir Jo'rayev" },
        { id: 2, name: "Hamidullo Abduxoliqov" },
        { id: 3, name: "Test student" },
        { id: 4, name: "Test student" },
        { id: 5, name: "Test student" },
        // boshqa talabalar
    ];

    return ( 
        <div className="">
            {/* <h2 className="font-semibold text-2xl text-gray-800">First Course · First teacher</h2> */}

            <div className="flex w-full gap-7">
                <div className="bg-transparent w-[25%]">
                    {/* Card */}
                    <div className="bg-white shadow-md rounded-xl py-4 px-5">
                        <div className="flex justify-between items-start mb-4">
                        <div className="">
                            <h2 className="font-semibold text-2xl text-gray-800">{department.name}</h2>
                            <div className="flex gap-2 mt-4">
                                <span className="text-gray-600 text-md">Rahbar: </span>
                                <span className="text-gray-600 text-md">{department.head&&`${department.head.first_name} ${department.head.last_name}`}</span>
                            </div>
                            <div className="flex gap-2 mt-1">
                                <span className="text-gray-600 text-md">Xodimlarni max soni: </span>
                                <span className="text-gray-600 text-md">{department.max_employee}</span>
                            </div>
                            <div className="flex gap-2 mt-1">
                                <span className="text-gray-600 text-md">Xodimlar soni: </span>
                                <span className="text-gray-600 text-md">{department.employee_count}</span>
                            </div>
                            <div className="flex gap-2 mt-1">
                                <span className="text-gray-600 text-md">Bosh ish o'rni: </span>
                                <span className="text-gray-600 text-md">{department.free_slots}</span>
                            </div>
                            {/* <div className="flex gap-2 mt-1"> */}
                                <p className="text-gray-600 text-md text-justify">Ma'lumot: {department.description}</p>
                            {/* </div> */}
                        </div>
                        <div className="flex flex-col gap-2">
                            <button className="p-2 rounded-full border text-green-500 hover:bg-green-100"><FaPlus /></button>
                            {/* <button className="p-2 rounded-full border text-gray-600 hover:bg-gray-100"><FaRegEdit /></button> */}
                            {/* <button className="p-2 rounded-full border text-red-500 hover:bg-red-100"><FaRegTrashAlt /></button> */}
                            <button className="p-2 rounded-full border text-blue-500 hover:bg-blue-100"><FaRegEnvelope /></button>
                        </div>
                        
                        </div>
                        {/* Students */}
                    <div className="border-t">
                    {/* <h2 className="font-semibold text-xl text-gray-700">Xodimlar</h2>
                    {studentList.map((student) => (
                        <div key={student.id} className="flex justify-start items-center py-2 px-3 bg-slate-100 rounded-md">
                            <span className="text-gray-700 w-[60%]">{student.name}</span>
                            <span className="text-gray-400 w-[38%]">(00) 000-00-00</span>
                            <span className="text-gray-400 w-[2%]">⋮</span>
                        </div>
                    ))} */}
                    <p className="text-gray-400 text-md text-right pt-2 cursor-pointer hover:underline hover:text-gray-500 duration-200">
                        Arxivlangan xodimlarni ko‘rsatish
                    </p>
                    </div>
                    </div>
                </div>
                

                <div className="bg-transparent w-[75%]">
                    {/* Tabs */}
                    <div className="bg-white shadow-md rounded-xl p-6">
                        {/* Tab headers */}
                        <div className="flex border-b border-gray-200 mb-4">
                        {["employee", "online", "chegirma", "tarix"].map((tab) => (
                            <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 font-medium ${
                                activeTab === tab
                                ? "border-b-2 border-gray-500 text-gray-700"
                                : "text-gray-500"
                            }`}
                            >
                            {tab === "employee" ? "Xodimlar" :
                            tab === "online" ? "Onlayn Darslar va materiallar" :
                            tab === "chegirma" ? "Chegirmali Narx" : "Tarix"}
                            </button>
                        ))}
                        </div>

                        {/* Tab content */}
                        {activeTab === "employee" && (
                        <table className="w-full text-sm text-left text-gray-700">
                            <thead className="text-gray-500 border-b">
                            <tr>
                                <th className="py-2">F.I.SH</th>
                                {[12, 15, 17, 19, 22, 24, 26, 29, 31].map((day) => (
                                <th key={day} className="py-2 text-center">{day} avg</th>
                                ))}
                            </tr>
                            </thead>
                            <tbody>
                            {studentList.map((student) => (
                                <tr key={student.id} className="border-b">
                                <td className="py-2">{student.name}</td>
                                {[12, 15, 17, 19, 22, 24, 26, 29, 31].map((day) => (
                                    <td key={day} className="py-2 text-center">
                                        <input type="checkbox" className="checkbox checkbox-neutral border-gray-400" />
                                    {/* <input type="checkbox" className="w-4 h-4 text-blue-600 rounded"/> */}
                                    </td>
                                ))}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DepartmentInfo;