// src/components/Navbar.jsx
import { useState } from "react";
import { CgMenuGridO } from "react-icons/cg";
import { BiSearch } from "react-icons/bi";
import { FaUsersCog } from "react-icons/fa";
import { Link, Links } from "react-router-dom";
import { FiSettings, FiShield, FiLogOut, FiGrid, FiSmartphone } from "react-icons/fi";


function Navbar() {
  const [showMap, setShowMap] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 h-[81px] bg-white border-b flex items-center justify-between pl-[56px] pr-8 shadow-md ">
        {/* Logo */}
        <div className="flex items-center gap-3 font-bold text-xl">
          <Link to={"/"}>
            <FaUsersCog size={39} className="text-gray-700" />
          </Link>
          <span className="text-gray-600">HRM System</span>
        </div>

        {/* Search */}
        <div className="relative w-1/6">
          <input
            type="text"
            placeholder="Qidiruv"
            className="input input-bordered w-full rounded-full pr-10 border border-gray-300 bg-gray-100 focus:outline-none focus:border-gray-400 h-7 md:h-8 lg:h-9 xl:h-9 2xl:h-10 3xl:h-[44px] text-black"
          />
          <BiSearch className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 text-lg pointer-events-none z-10" />
        </div>



        {/* User / Language */}
        <div className="flex items-center gap-8 text-gray-600">
          {/* Language dropdown */}
          <div className="flex items-center gap-4">
            <div className="dropdown dropdown-end dropdown-bottom">
              <div
                tabIndex={0}
                role="button"
                className="tooltip tooltip-bottom flex cursor-pointer items-center gap-2 py-3 text-[14px] text-gray-700 font-semibold"
                data-tip={"Tez orada"}
              >
                <span>
                  <img src="/flags/uz.svg" alt="" />
                </span>
                <span className="font-montserrat font-[500]">O'zbek </span>
              </div>
              <ul
                tabIndex={0}
                className="z-1 menu dropdown-content w-40 rounded-box bg-base-100 p-2 shadow-sm bg-[#f0fcff]"
              >
                <li>
                  <div className="flex">
                    <span>
                      <img src="/flags/uz.svg" alt="" />
                    </span>
                    <span className="font-montserrat font-semibold">
                      O'zbekcha{" "}
                    </span>
                  </div>
                </li>
                <li>
                  <div className="flex">
                    <span>
                      <img src="/flags/ru.svg" alt="" />
                    </span>
                    <span className="font-montserrat font-semibold">
                      Русский
                    </span>
                  </div>
                </li>
                <li>
                  <div className="flex">
                    <span>
                      <img src="/flags/uk.svg" alt="" />
                    </span>
                    <span className="font-montserrat font-semibold">
                      English
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="xl:hidden" onClick={() => setShowMap(true)}>
              <CgMenuGridO color="white" size={28} className="cursor-pointer" />
            </div>
          </div>

          {/* Mobile menu icon */}
          <div className="xl:hidden" onClick={() => setShowMap(true)}>
            <CgMenuGridO color="gray" size={28} className="cursor-pointer" />
          </div>

          {/* User account */}
          {/* <div className="dropdown dropdown-end">
            <div 
              tabIndex={0} 
              role="button" 
              className="bg-transparent"
            >
              <div className="avatar">
                    <div className="w-10 rounded-full">
                      <img src="https://i.pravatar.cc/40" alt="user" />
                    </div>
              </div>
            </div>

            <ul 
            tabIndex={0} 
            className="menu menu-sm dropdown-content mt-3 w-52 rounded-xl bg-white p-2 shadow-lg border border-gray-100"
          >
            <li className="rounded-lg transition duration-200">
              <div className="flex items-center gap-2 px-3 ml-2 py-2">
                <div>
                  <p className="font-medium text-gray-800 text-[16px]">Jahongir Jo'rayev</p>
                  <p className="text-sm text-gray-500">Admin</p>
                </div>
              </div>
            </li>

            <li className="hover:bg-gray-100 rounded-lg transition duration-200">
              <Link>
              <div className="px-3 py-1 text-[15px] font-medium text-gray-800">
                Profil
              </div>
              </Link>
              
            </li>
            <li className="hover:bg-gray-100 rounded-lg transition duration-200">
              <Link to={'/login'}>
                <div className="px-3 py-1 text-[15px] font-medium text-gray-800">
                  Chiqish
                </div>
              </Link>
              
            </li>
          </ul>

          </div> */}

          <div className="relative">
            {/* Navbar */}
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-full px-3 py-1 bg-transparent"
              >
                <div className="avatar">
                    <div className="w-10 rounded-full">
                      <img src="https://i.pravatar.cc/40" alt="user" />
                    </div>
                </div>
              </button>

            {/* Profile Card dropdown */}
            {open && <div onClick={() => setOpen(false)}>

              <div onClick={(e) => e.stopPropagation()} className="absolute top-14 right-2 w-96 bg-slate-300/40 rounded-2xl shadow-md p-4 space-y-3 z-50 border border-gray-200 backdrop-blur-sm">
                {/* Header */}
                <div className="flex items-center space-x-3 border border-gray-200 p-4 rounded-xl shadow-sm bg-gray-50">
                  <div className="avatar">
                              <div className="w-10 rounded-full">
                                <img src="https://i.pravatar.cc/40" alt="user" />
                              </div>
                        </div>
                  <div>
                    <h2 className="font-semibold text-gray-800 text-md">Jahongir Jo'rayev</h2>
                    <p className="text-sm text-gray-500">Administrator</p>
                  </div>
                </div>

                {/* Mobile login */}
                <div className="border rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-700">Mobile login</p>
                    <button className="text-sm text-blue-600 hover:underline">
                      Show QR code
                    </button>
                  </div>
                  <FiSmartphone className="text-gray-500 text-2xl" />
                </div>

                {/* Bitrix24 for Linux */}
                <div className="border rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-700">Bitrix24 for Linux</p>
                    <button className="text-sm text-blue-600 border border-blue-600 px-3 py-1 rounded-lg hover:bg-blue-50">
                      Install
                    </button>
                  </div>
                </div>

                {/* Two-factor auth */}
                <div className="border rounded-xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FiShield className="text-gray-500 text-lg" />
                    <p className="font-medium text-gray-700">Two-factor authentication</p>
                  </div>
                  <button className="text-sm text-blue-600 hover:underline">
                    Enable
                  </button>
                </div>

                {/* Extensions */}
                <div className="border rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-2">
                    <FiGrid className="text-gray-500 text-lg" />
                    <p className="font-medium text-gray-700">Extensions</p>
                  </div>
                  <span className="text-gray-400">{">"}</span>
                </div>

                {/* Bottom buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full border rounded-xl py-3 hover:bg-gray-50">
                    Themes
                  </button>
                  <button className="w-full border border-gray-100 bg-slate-50 rounded-xl py-3 text-red-600 hover:bg-gray-100 duration-300 shadow-sm">
                    <Link className="flex items-center justify-center gap-1">
                        <FiLogOut className="text-lg" /> Log out
                    </Link>
                  </button>
                </div>
              </div>

            </div>}
          </div>
        </div>
      </header>

      {/* SITE MAP MODAL */}
      {/* <SiteMapModal open={showMap} onClose={() => setShowMap(false)} /> */}
    </>
  );
}

export default Navbar;
