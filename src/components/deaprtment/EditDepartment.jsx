import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import EmployeeService from "../../services/employee/employee";
import { handleGetEmployeeHeads } from "../../features/employee/employeeSlice";
import DeparmentService from "../../services/department/department";
import { toast } from "react-toastify";


export default function EditDepartment({ onClose, department, refresh }) {
  const dispatch = useDispatch();
  const { employeeHeads } = useSelector((state) => state.employee);
  const {departments} = useSelector(state => state.department)

  // Employee heads olish
  const getEmployeeHeadsData = async () => {
    try {
      const departmentId = department.id
      const response = await EmployeeService.getEmployeeHeads(departmentId);
      dispatch(handleGetEmployeeHeads(response));
      console.log(response);
      
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmployeeHeadsData();
  }, []);

  // ✅ Validatsiya
  const validationSchema = Yup.object({
    name: Yup.string().required("Nomini kiriting"),
    head_id: Yup.string(),
    max_employee: Yup.number()
      .typeError("Faqat raqam kiriting")
      .integer("Butun son bo‘lishi kerak")
      .required("Majburiy")
      .min(0),
    description: Yup.string().max(500, "500 ta belgidan oshmasligi kerak"),
  });
//   console.log(validationSchema, 'validate');
  

  // 🔹 Formik initial values (department dan keladi)
  const initialValues = {
    name: department?.name || "",
    head_id: department?.head.id ? String(department.head.id) : "",
    max_employee: department?.max_employee || 0,
    description: department?.description || "",
  };
  

  // ✅ Update qilish
  const handleSubmit = async (values, { setSubmitting }) => {
    console.log("✅ Submit bosildi, values:", values); // Debug
    const payload = {
      ...values,
      head_id: parseInt(values.head_id, 10),
    };

    try {
      await DeparmentService.updateDepartment(department.id, payload);
    //   alert("✅ Bo‘lim yangilandi!");
      refresh(); // ro‘yxatni yangilash
      onClose();
      toast.success("Muvaffaqiyatli yangilandi!")
      console.log(departments, "deparments update");
      
    } catch (error) {
      console.log("Xatolik:", error);
      alert("❌ Yangilashda xatolik yuz berdi!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
    //   validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-md text-gray-700 mb-1">
              Nomi <span className="text-red-500">*</span>
            </label>
            <Field
              name="name"
              type="text"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-md bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none appearance-none shadow-sm transition text-gray-800 text-md"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="py-2 px-3 hover:bg-gray-100 cursor-pointer border border-gray-800 text-gray-800 text-md"
            />
          </div>

          {/* Head select */}
          <div>
            <label className="text-md text-gray-800 mb-1">Rahbar tanlang</label>
            <Field
              as="select"
              name="head_id"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-md bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none appearance-none shadow-sm transition text-gray-800 text-md"
            >
              <option value="" className="text-gray-800 border border-gray-800">Variantlarni tanlang</option>
              {employeeHeads?.map((item) => (
                <option key={item.id} value={String(item.id)} className="py-2 px-3 hover:bg-gray-100 cursor-pointer border border-gray-800 text-gray-800 text-md">
                  {item.first_name} {item.last_name}
                </option>
              ))}
            </Field>
            <ErrorMessage
              name="head_id"
              component="div"
              className="text-red-500 text-xs mt-1"
            />
          </div>

          {/* Max employee */}
          <div>
            <label className="text-md text-gray-700">
              Max xodimlar soni <span className="text-red-500">*</span>
            </label>
            <Field
              name="max_employee"
              type="number"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
            />
            <ErrorMessage
              name="max_employee"
              component="div"
              className="text-red-500 text-xs mt-1"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-md text-gray-700 mb-1">Izoh</label>
            <Field
              as="textarea"
              name="description"
              placeholder="Izoh yozing..."
              rows="4"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-md resize-none focus:ring focus:ring-blue-200 focus:outline-none bg-transparent text-gray-800"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700 text-white rounded-lg p-3"
            >
              {isSubmitting ? "Yuborilmoqda..." : "Yangilash"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
