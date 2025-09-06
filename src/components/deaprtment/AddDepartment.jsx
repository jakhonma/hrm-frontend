import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaChalkboardTeacher } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import EmployeeService from "../../services/employee/employee";
import { handleGetEmployeeHeads } from "../../features/employee/employeeSlice";
import DeparmentService from "../../services/department/department";
// import toast from "daisyui/components/toast";
import { toast } from "react-toastify";


export default function AddDepartment({ onClose, refresh }) {
    const dispatch = useDispatch()
    const {employeeHeads} = useSelector(state => state.employee)

    const getEmployeeHeadsData = async () => {
    try {
      const response = await EmployeeService.getEmployeeHeads(0)
      dispatch(handleGetEmployeeHeads(response));
      console.log(response, "response");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(()=>{
    getEmployeeHeadsData()
  }, [])
  // Validatsiya sxemasi
  const validationSchema = Yup.object({
    name: Yup.string().required("Nomini kiriting"),
    head_id: Yup.string(),
    max_employee: Yup.number()
    .typeError("Faqat raqam kiriting")
    .integer("Butun son bo‘lishi kerak")
    .required("Yosh majburiy")
    .min(0),

    description: Yup.string().max(500, "500 ta belgidan oshmasligi kerak"),
  });

  console.log("Added");

  // Formik boshlang'ich qiymatlar
  const initialValues = {
    name: "",
    head_id: "",
    max_employee: 0,
    description: "",
  };

  // Submit funksiyasi
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    const payload = {
        ...values,
        head_id: parseInt(values.head_id, 10),
    };

    
    try {
      const response = await DeparmentService.createDepartment(payload)

      toast.success("Muvaffaqiyatli qo'shildi!")
      resetForm();
      onClose();
      refresh()
    } catch (error) {
      console.log("Xatolik:", error);
      toast.error(error)
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
        {/* Formik */}
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            
            <Form className="space-y-4">
              {/* Nomi */}
              <div>
                <label className="block text-md text-gray-700 mb-1">Nomi <span className="text-red-500">*</span></label>
                <Field
                  name="name"
                  type="text"
                  placeholder="Bo'lim nomi kiriting"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-md focus:ring focus:ring-blue-200 focus:outline-none bg-transparent text-gray-800 text-md"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* O‘qituvchi */}
              <div className="mb-4">
      <label className="text-md text-gray-800 mb-1 flex items-center gap-2">
        {/* <FaChalkboardTeacher className="text-gray-500" /> */}
        Rahbar tanlang
      </label>
      <div className="relative">
        <Field
          as="select"
          name="head_id"
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-md bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none appearance-none shadow-sm transition text-gray-800 text-md"
        >
          <option value="" className="text-gray-800 border border-gray-800">
            Variantlarni tanlang
          </option>
          {employeeHeads?.map((item, index) => {
            return (
                <option
                    value={item.id}
                    key={item.id}
                    className="py-2 px-3 hover:bg-gray-100 cursor-pointer border border-gray-800 text-gray-800 text-md"
                >
                    {item.first_name} {item.last_name}
                </option>
            )
          })}
        </Field>

        {/* pastga tushadigan icon */}
        <svg
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          width={20}
          height={20}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <ErrorMessage
        name="head_id"
        component="div"
        className="text-red-500 text-xs mt-1"
      />
    </div>

              {/* Integer input */}
              <div>
                <label className="text-md text-gray-700 flex gap-1">
                    <span>Max xodimlar soni</span> 
                    <span className="text-red-500">*</span>
                </label>
                <Field
                    name="max_employee"
                    type="number"
                    placeholder="Max xodimlar kiriting"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                />
                <ErrorMessage
                    name="max_employee"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                />
                </div>

              {/* Vaqt */}
              {/* <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Darsning boshlanish vaqti
                </label>
                <Field
                  name="startTime"
                  type="time"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring focus:ring-blue-200 focus:outline-none"
                />
                <ErrorMessage
                  name="startTime"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div> */}

              {/* Sana */}
              {/* <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Guruh boshlanish sanasi
                </label>
                <Field
                  name="startDate"
                  type="date"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring focus:ring-blue-200 focus:outline-none"
                />
                <ErrorMessage
                  name="startDate"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div> */}

              {/* Izoh / Qo‘shimcha ma’lumot */}
              <div>
                <label className="block text-md text-gray-700 mb-1">
                  Qo‘shimcha ma’lumot
                </label>
                <Field
                  as="textarea"
                  name="description"
                  placeholder="Izoh yozing..."
                  rows="4"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-md resize-none focus:ring focus:ring-blue-200 focus:outline-none bg-transparent text-gray-800"
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 text-md disabled:opacity-50"
                >
                  {isSubmitting ? "Yuborilmoqda..." : "Yuborish"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
    </div>
  );
}
