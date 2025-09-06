import React from "react";
import AddDepartment from "./AddDepartment";
import EditDepartment from "./EditDepartment";

function DepartmentModal({ isOpen, onClose, department, refresh }) {
  if (!isOpen) return null;
  console.log(isOpen, department, onClose);
  

  return (
    <el-dialog>
              <dialog id="drawer" open={isOpen}  aria-labelledby="drawer-title"
                className="fixed inset-0 z-[1000000] size-auto max-h-none max-w-none overflow-hidden bg-transparent not-open:hidden backdrop:bg-transparent">
    
                <el-dialog-backdrop
                  className="absolute inset-0 bg-gray-900/50 transition-opacity duration-700 ease-out data-closed:opacity-0 ">
                </el-dialog-backdrop>
    
                <div tabIndex="0" className="absolute inset-0 pl-10 focus:outline-none sm:pl-16">
                  <el-dialog-panel
                    className="group/dialog-panel relative ml-auto block size-full max-w-md transform
                          data-closed:translate-x-full 
                          animate-slide-in sm:animate-slide-in-lg">
    
                    <div
                      className="absolute top-4 right-2 -ml-8 flex pt-4 pr-2 opacity-100 transition-opacity duration-700 ease-out group-data-closed/dialog-panel:opacity-0 sm:-ml-10 sm:pr-4 ">
                      <button type="button" command="close" commandfor="drawer" onClick={onClose}
                        className="relative rounded-full text-gray-600 z-50 hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ">
                        <span className="absolute -inset-2.5"></span>
                        <span className="sr-only">Close panel</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-6">
                          <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
    
                    <div
                      className="relative flex h-full flex-col overflow-y-auto bg-gray-50 py-5 shadow-xl after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-white/10">
                      <div className="px-4 sm:px-6 py-2 border-b-[1.5px] border-gray-300 pb-4">
                        <h2 id="drawer-title" className="font-semibold text-gray-700 text-2xl">Yangi tashkilot qo'shish</h2>
                      </div>
                      <div className="relative mt-6 flex-1 px-4 sm:px-6">
                        {/* Form */}
                        {department ? (
                          <EditDepartment department={department} onClose={onClose} refresh={refresh} />
                        ) : (
                          <AddDepartment onClose={onClose} refresh={refresh} />
                        )}
                      </div>
                    </div>
                  </el-dialog-panel>
                </div>
              </dialog>
            </el-dialog>
  );
}

export default DepartmentModal;
