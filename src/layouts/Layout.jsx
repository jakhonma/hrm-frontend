import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Helper from "../components/Helper";
import { ToastContainer } from "react-toastify";

function Layout() {
  return (
    <div className="flex flex-col h-screen">
      {/* Navbar butun yuqori qismni egallaydi */}
      <Navbar />

      {/* Qolgan qismi */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto mt-3">
          <div className="ml-6">
            <Outlet />
            <ToastContainer position="top-right" autoClose={3000} />
          </div>
          <Helper/>
        </main>
      </div>
    </div>
  );
}

export default Layout;
